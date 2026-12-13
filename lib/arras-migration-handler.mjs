import Redis from "ioredis";
import { readBoundedJSON } from "./arras-telemetry-schema.mjs";
import { telemetrySettings } from "./arras-telemetry-store.mjs";

// The final direct-download app (2.6) reports two kinds of anonymous event:
// a click on "Move to App Store" (from the farewell sheet, banner or menu) and
// one completed move (from the App Store edition's handoff). Each carries only
// the event, its source and the app version. There is no installation ID, so
// events cannot be deduplicated; the totals are click and completion counts.
export const MAX_BODY_BYTES = 256;
export const MAX_REQUESTS_PER_MINUTE = 300;
export const MAX_REQUESTS_PER_DAY = 20_000;
export const RETENTION_DAYS = 400;
const SOURCES = { move_clicked: new Set(["farewell", "banner", "menu"]), migration_completed: new Set(["handoff"]) };
const VERSION = /^\d{1,2}\.\d{1,2}\.\d{1,2}$/;
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const json = (body, status) => Response.json(body, { status, headers });
const empty = (status) => new Response(null, { status, headers });

/** Returns `{event, source, version}` for an exact, known payload, otherwise null. */
export function validateMigrationEvent(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const keys = Object.keys(body).sort();
  if (keys.join(",") !== "event,source,version") return null;
  const { event, source, version } = body;
  if (typeof event !== "string" || !Object.hasOwn(SOURCES, event)) return null;
  if (typeof source !== "string" || !SOURCES[event].has(source)) return null;
  if (typeof version !== "string" || !VERSION.test(version)) return null;
  return { event, source, version };
}

export function migrationSettings(env = process.env) {
  const base = telemetrySettings(env);
  // On by default so a deploy never silently drops counts; set
  // ARRAS_MIGRATION_DISABLED=1 (or the Redis `disabled` key) to stop collection.
  return { ...base, enabled: env.ARRAS_MIGRATION_DISABLED !== "1" };
}

// One script checks the kill switch and both budgets, then counts, so a
// rejected request never touches the counters.
export const COUNT_SCRIPT = `
local prefix, event, source, version = ARGV[1], ARGV[2], ARGV[3], ARGV[4]
local day, minute, ttl = ARGV[5], ARGV[6], tonumber(ARGV[7])
local perMinute, perDay = tonumber(ARGV[8]), tonumber(ARGV[9])
local minuteKey, budgetKey = prefix .. ':requests:' .. minute, prefix .. ':budget:' .. day
local controls = redis.call('MGET', prefix .. ':disabled', minuteKey, budgetKey)
if controls[1] == '1' then return 410 end
local m, d = tonumber(controls[2] or '0'), tonumber(controls[3] or '0')
if m >= perMinute or d >= perDay then return 429 end
redis.call('SETEX', minuteKey, 120, m + 1)
redis.call('SETEX', budgetKey, 2 * 86400, d + 1)
local dayKey, totals = prefix .. ':day:' .. day, prefix .. ':totals'
for _, key in ipairs({dayKey, totals}) do
  redis.call('HINCRBY', key, event, 1)
  redis.call('HINCRBY', key, event .. ':' .. source, 1)
  redis.call('HINCRBY', key, event .. ':version:' .. version, 1)
end
redis.call('EXPIRE', dayKey, ttl)
return 204
`;

export function makeMigrationStore(settings, namespace = "arras:migration:v1") {
  const prefix = `${namespace}:${settings.environment}`;
  return {
    configured: Boolean(settings.redisURL),
    async count({ event, source, version }, now = Date.now()) {
      const redis = new Redis({
        disableClientInfo: true, lazyConnect: true, enableOfflineQueue: false, maxRetriesPerRequest: 0,
        connectTimeout: 2000, commandTimeout: 2000, retryStrategy: () => null,
        ...(settings.requireTLS ? { tls: { servername: new URL(settings.redisURL).hostname, rejectUnauthorized: true } } : {}),
      }, settings.redisURL);
      redis.on("error", () => {});
      try {
        await redis.connect();
        return await redis.eval(COUNT_SCRIPT, 0, prefix, event, source, version,
          new Date(now).toISOString().slice(0, 10), Math.floor(now / 60_000), RETENTION_DAYS * 86400,
          MAX_REQUESTS_PER_MINUTE, MAX_REQUESTS_PER_DAY);
      } finally { redis.disconnect(); }
    },
  };
}

export function makeMigrationHandler(settings = migrationSettings(), store = makeMigrationStore(settings)) {
  return async function POST(request) {
    if (new URL(request.url).search || request.headers.has("origin")) return json({ error: "Unsupported request." }, 403);
    if (!settings.enabled) return json({ error: "Disabled." }, 410);
    if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get("content-type") || "") ||
        request.headers.has("content-encoding")) return json({ error: "JSON required." }, 415);
    let body;
    try { body = await readBoundedJSON(request, MAX_BODY_BYTES); }
    catch (e) { return json({ error: "Invalid payload." }, e instanceof RangeError ? 413 : 400); }
    const event = validateMigrationEvent(body);
    if (!event) return json({ error: "Invalid schema." }, 422);
    if (!store.configured) return empty(204);
    try {
      const status = Number(await store.count(event));
      if (status === 204) return empty(204);
      if (status === 429) return json({ error: "Rate limited." }, 429);
      if (status === 410) return json({ error: "Disabled." }, 410);
      return json({ error: "Unavailable." }, 503);
    } catch { return json({ error: "Unavailable." }, 503); }
  };
}
