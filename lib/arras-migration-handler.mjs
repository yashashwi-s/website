import { createHmac } from "node:crypto";
import Redis from "ioredis";
import { readBoundedJSON } from "./arras-telemetry-schema.mjs";
import { telemetrySettings } from "./arras-telemetry-store.mjs";

// The final direct-download app (2.6) reports two kinds of anonymous event:
// a click on "Move to App Store" (from the farewell sheet, banner or menu) and
// one completed move (from the App Store edition's handoff). Each carries only
// the event, its source and the app version. There is no installation ID, so the
// server cannot deduplicate; the app sends each event at most once per copy and
// retries undelivered ones, so the totals read as Macs, not clicks.
export const MAX_BODY_BYTES = 256;
export const MAX_REQUESTS_PER_MINUTE = 300;
export const MAX_REQUESTS_PER_IP_PER_MINUTE = 10;
export const MAX_REQUESTS_PER_DAY = 20_000;
export const MAX_HASH_FIELDS = 32;
export const RETENTION_DAYS = 400;
export const ALLOWED_VERSIONS = new Set(["2.6.0"]);
const SOURCES = { move_clicked: new Set(["farewell", "banner", "menu"]), migration_completed: new Set(["handoff"]) };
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
  if (typeof version !== "string" || !ALLOWED_VERSIONS.has(version)) return null;
  return { event, source, version };
}

/** Reads the platform-provided client IP (ignoring spoofable x-forwarded-for). */
export function extractClientIP(requestHeaders) {
  const vercelIP = requestHeaders?.get?.("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIP) return vercelIP;
  const realIP = requestHeaders?.get?.("x-real-ip")?.trim();
  if (realIP) return realIP;
  return null;
}

/** Returns an ephemeral minute-scoped HMAC bucket key; never stores raw IPs. */
export function hashClientIPForMinute(ip, minute, salt = "arras-migration-v1") {
  if (!ip || typeof ip !== "string") return "";
  return createHmac("sha256", salt || "arras-migration-v1")
    .update(`${minute}:${ip}`)
    .digest("hex")
    .slice(0, 16);
}

export function migrationSettings(env = process.env) {
  const base = telemetrySettings(env);
  // On by default so a deploy never silently drops counts; set
  // ARRAS_MIGRATION_DISABLED=1 (or the Redis `disabled` key) to stop collection.
  return {
    ...base,
    enabled: env.ARRAS_MIGRATION_DISABLED !== "1",
    rateLimitSalt: env.ARRAS_MIGRATION_RATE_SALT || base.redisURL || `arras-migration-v1:${base.environment}`,
  };
}

// One script checks the kill switch, per-IP limit, and global budgets before
// touching counters, so a rejected request (or abusive single IP) never burns
// the global cap or writes to totals. Both hashes also enforce a hard field cap.
export const COUNT_SCRIPT = `
local prefix, event, source, version = ARGV[1], ARGV[2], ARGV[3], ARGV[4]
local day, minute, ttl = ARGV[5], ARGV[6], tonumber(ARGV[7])
local perMinute, perDay = tonumber(ARGV[8]), tonumber(ARGV[9])
local ipHash, perIpMinute, maxFields = ARGV[10], tonumber(ARGV[11]), tonumber(ARGV[12])
local minuteKey, budgetKey = prefix .. ':requests:' .. minute, prefix .. ':budget:' .. day
local ipKey = (ipHash ~= '' and perIpMinute > 0) and (prefix .. ':ip:' .. minute .. ':' .. ipHash) or nil
local controls
if ipKey then
  controls = redis.call('MGET', prefix .. ':disabled', minuteKey, budgetKey, ipKey)
else
  controls = redis.call('MGET', prefix .. ':disabled', minuteKey, budgetKey)
end
if controls[1] == '1' then return 410 end
local m, d = tonumber(controls[2] or '0'), tonumber(controls[3] or '0')
local ipCount = ipKey and tonumber(controls[4] or '0') or 0
if (ipKey and ipCount >= perIpMinute) or m >= perMinute or d >= perDay then return 429 end
if ipKey then redis.call('SETEX', ipKey, 120, ipCount + 1) end
redis.call('SETEX', minuteKey, 120, m + 1)
redis.call('SETEX', budgetKey, 2 * 86400, d + 1)
local dayKey, totals = prefix .. ':day:' .. day, prefix .. ':totals'
local fields = { event, event .. ':' .. source, event .. ':version:' .. version }
for _, key in ipairs({dayKey, totals}) do
  for _, field in ipairs(fields) do
    if redis.call('HEXISTS', key, field) == 1 or redis.call('HLEN', key) < maxFields then
      redis.call('HINCRBY', key, field, 1)
    end
  end
end
redis.call('EXPIRE', dayKey, ttl)
return 204
`;

export function makeMigrationStore(settings, namespace = "arras:migration:v1") {
  const prefix = `${namespace}:${settings.environment}`;
  const salt = settings.rateLimitSalt || settings.redisURL || prefix;
  return {
    configured: Boolean(settings.redisURL),
    async count({ event, source, version }, now = Date.now(), { clientIP = null } = {}) {
      const minute = Math.floor(now / 60_000);
      const ipHash = hashClientIPForMinute(clientIP, minute, salt);
      const redis = new Redis({
        disableClientInfo: true, lazyConnect: true, enableOfflineQueue: false, maxRetriesPerRequest: 0,
        connectTimeout: 2000, commandTimeout: 2000, retryStrategy: () => null,
        ...(settings.requireTLS ? { tls: { servername: new URL(settings.redisURL).hostname, rejectUnauthorized: true } } : {}),
      }, settings.redisURL);
      redis.on("error", () => {});
      try {
        await redis.connect();
        return await redis.eval(COUNT_SCRIPT, 0, prefix, event, source, version,
          new Date(now).toISOString().slice(0, 10), minute, RETENTION_DAYS * 86400,
          MAX_REQUESTS_PER_MINUTE, MAX_REQUESTS_PER_DAY, ipHash, MAX_REQUESTS_PER_IP_PER_MINUTE, MAX_HASH_FIELDS);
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
    // Not 204: the app keeps an unconfirmed count and tries again at its next launch.
    if (!store.configured) return json({ error: "Unavailable." }, 503);
    const clientIP = extractClientIP(request.headers);
    try {
      const status = Number(await store.count(event, Date.now(), { clientIP }));
      if (status === 204) return empty(204);
      if (status === 429) return json({ error: "Rate limited." }, 429);
      if (status === 410) return json({ error: "Disabled." }, 410);
      return json({ error: "Unavailable." }, 503);
    } catch { return json({ error: "Unavailable." }, 503); }
  };
}
