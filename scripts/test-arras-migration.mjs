import test from "node:test";
import assert from "node:assert/strict";
import {
  makeMigrationHandler,
  validateMigrationEvent,
  migrationSettings,
  extractClientIP,
  hashClientIPForMinute,
  COUNT_SCRIPT,
  ALLOWED_VERSIONS,
  MAX_BODY_BYTES,
  MAX_HASH_FIELDS,
  MAX_REQUESTS_PER_IP_PER_MINUTE,
  MAX_REQUESTS_PER_MINUTE,
} from "../lib/arras-migration-handler.mjs";

const valid = { event: "move_clicked", source: "farewell", version: "2.6.0" };
const request = (body, headers = {}, url = "http://127.0.0.1:3000/api/migration/v1") => new Request(url, {
  method: "POST", headers: { "content-type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
});
function handler(changes = {}, settings = { enabled: true }) {
  const calls = [];
  const store = { configured: true, count: async (e) => { calls.push(e); return 204; }, ...changes };
  return { POST: makeMigrationHandler(settings, store), calls };
}

test("accepts exactly the two events and allowlisted direct versions", () => {
  assert.deepEqual([...ALLOWED_VERSIONS], ["2.6.0"]);
  assert.deepEqual(validateMigrationEvent(valid), valid);
  for (const source of ["farewell", "banner", "menu"]) assert.ok(validateMigrationEvent({ ...valid, source }));
  assert.ok(validateMigrationEvent({ event: "migration_completed", source: "handoff", version: "2.6.0" }));
  for (const bad of [
    { ...valid, source: "handoff" }, { event: "migration_completed", source: "menu", version: "2.6.0" },
    { ...valid, event: "other" }, { ...valid, version: "2.6" }, { ...valid, version: "x.y.z" }, { ...valid, version: 2 },
    { ...valid, version: "0.0.0" }, { ...valid, version: "2.5.3" }, { ...valid, version: "2.7.0" }, { ...valid, version: "99.99.99" },
    { ...valid, install_id: "abc" }, { event: "move_clicked", source: "menu" }, [], null, "move_clicked",
  ]) assert.equal(validateMigrationEvent(bad), null, JSON.stringify(bad));
});

test("counts a valid event and rejects everything else before storage", async () => {
  const { POST, calls } = handler();
  assert.equal((await POST(request(valid))).status, 204);
  assert.deepEqual(calls, [valid]);
  assert.equal((await POST(request({ ...valid, extra: 1 }))).status, 422);
  assert.equal((await POST(request({ ...valid, version: "99.99.99" }))).status, 422);
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal((await POST(request(valid, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await POST(request(valid, { "content-encoding": "gzip" }))).status, 415);
  assert.equal((await POST(request(valid, { origin: "https://example.com" }))).status, 403);
  assert.equal((await POST(request(valid, {}, "http://127.0.0.1:3000/api/migration/v1?x=1"))).status, 403);
  assert.equal((await POST(request({ ...valid, pad: "x".repeat(MAX_BODY_BYTES) }))).status, 413);
  assert.equal(calls.length, 1);
});

test("extracts trusted proxy IP, hashes ephemerally per minute, and enforces per-IP limits", async () => {
  assert.equal(extractClientIP(new Headers({ "x-vercel-forwarded-for": "198.51.100.7, 10.0.0.1", "x-real-ip": "203.0.113.2" })), "198.51.100.7");
  assert.equal(extractClientIP(new Headers({ "x-real-ip": "203.0.113.2", "x-forwarded-for": "192.0.2.9" })), "203.0.113.2");
  assert.equal(extractClientIP(new Headers({ "x-forwarded-for": "192.0.2.9" })), null);
  assert.equal(extractClientIP(new Headers()), null);

  const hashA = hashClientIPForMinute("198.51.100.7", 1000, "test-salt");
  const hashANextMin = hashClientIPForMinute("198.51.100.7", 1001, "test-salt");
  const hashB = hashClientIPForMinute("198.51.100.8", 1000, "test-salt");
  assert.equal(hashA.length, 16);
  assert.notEqual(hashA, hashANextMin, "IP hash rotates every minute");
  assert.notEqual(hashA, hashB);
  assert.ok(!hashA.includes("198") && !hashA.includes("100"));
  assert.equal(hashClientIPForMinute(null, 1000, "test-salt"), "");

  // Simulate per-IP minute rate limiting through makeMigrationHandler.
  const perIPCounts = new Map();
  let globalCount = 0;
  const { POST } = handler({
    count: async (_event, _now, { clientIP } = {}) => {
      if (clientIP) {
        const current = perIPCounts.get(clientIP) || 0;
        if (current >= MAX_REQUESTS_PER_IP_PER_MINUTE) return 429;
        perIPCounts.set(clientIP, current + 1);
      }
      globalCount += 1;
      return 204;
    },
  });
  for (let i = 0; i < MAX_REQUESTS_PER_IP_PER_MINUTE; i++) {
    assert.equal((await POST(request(valid, { "x-vercel-forwarded-for": "198.51.100.42" }))).status, 204);
  }
  assert.equal((await POST(request(valid, { "x-vercel-forwarded-for": "198.51.100.42" }))).status, 429);
  assert.equal((await POST(request(valid, { "x-real-ip": "203.0.113.99" }))).status, 204, "another caller is unaffected");
  assert.equal(globalCount, MAX_REQUESTS_PER_IP_PER_MINUTE + 1, "rejected per-IP calls do not consume the global budget");
  assert.ok(MAX_HASH_FIELDS <= 32);
  assert.match(COUNT_SCRIPT, /HLEN.*<\s*maxFields/);
  assert.match(COUNT_SCRIPT, /ipKey.*ipCount\s*>=\s*perIpMinute/);
});

test("honours the kill switch, budgets and storage failures", async () => {
  assert.equal((await handler({}, { enabled: false }).POST(request(valid))).status, 410);
  assert.equal((await handler({ count: async () => 429 }).POST(request(valid))).status, 429);
  assert.equal((await handler({ count: async () => 410 }).POST(request(valid))).status, 410);
  assert.equal((await handler({ count: async () => { throw new Error("down"); } }).POST(request(valid))).status, 503);
  assert.equal((await handler({ configured: false }).POST(request(valid))).status, 503);
  assert.equal(migrationSettings({}).enabled, true);
  assert.equal(migrationSettings({ ARRAS_MIGRATION_DISABLED: "1" }).enabled, false);
});

const url = process.env.ARRAS_TELEMETRY_TEST_REDIS_URL;
test("Redis counts, retention, kill switch, per-IP rate limit and hash field cap", { skip: !url }, async () => {
  const { default: Redis } = await import("ioredis");
  const { makeMigrationStore } = await import("../lib/arras-migration-handler.mjs");
  const namespace = `test:migration:${Date.now()}`;
  const prefix = `${namespace}:development`;
  const store = makeMigrationStore({ redisURL: url, environment: "development", rateLimitSalt: "test-salt" }, namespace);
  const r = new Redis(url);
  try {
    const now = Date.UTC(2026, 11, 18, 10, 0);
    assert.equal(await store.count(valid, now), 204);
    assert.equal(await store.count({ event: "migration_completed", source: "handoff", version: "2.6.0" }, now), 204);
    const totals = await r.hgetall(`${prefix}:totals`);
    assert.deepEqual(totals, await r.hgetall(`${prefix}:day:2026-12-18`));
    assert.equal(totals.move_clicked, "1");
    assert.equal(totals["move_clicked:farewell"], "1");
    assert.equal(totals["migration_completed:version:2.6.0"], "1");
    const ttl = await r.ttl(`${prefix}:day:2026-12-18`);
    assert.ok(ttl > 399 * 86400 && ttl <= 400 * 86400);
    assert.equal(await r.ttl(`${prefix}:totals`), -1, "running totals do not expire");

    // Per-IP minute bucket rate limiting: abusive IP hits 429 without burning global budget.
    const ipNow = Date.UTC(2026, 11, 18, 10, 5);
    const ipMinute = Math.floor(ipNow / 60_000);
    for (let i = 0; i < MAX_REQUESTS_PER_IP_PER_MINUTE; i++) {
      assert.equal(await store.count(valid, ipNow, { clientIP: "198.51.100.55" }), 204);
    }
    assert.equal(await store.count(valid, ipNow, { clientIP: "198.51.100.55" }), 429);
    assert.equal(await r.get(`${prefix}:requests:${ipMinute}`), String(MAX_REQUESTS_PER_IP_PER_MINUTE), "429 does not increment global minute counter");
    assert.equal(await store.count(valid, ipNow, { clientIP: "203.0.113.77" }), 204, "other IPs still succeed");
    const ipHash = hashClientIPForMinute("198.51.100.55", ipMinute, "test-salt");
    const ipTTL = await r.ttl(`${prefix}:ip:${ipMinute}:${ipHash}`);
    assert.ok(ipTTL > 0 && ipTTL <= 120, "per-IP bucket expires within 2 minutes");

    // Defense-in-depth hash field cap inside COUNT_SCRIPT (<= MAX_HASH_FIELDS).
    const capPrefix = `${namespace}:cap`;
    for (let i = 0; i < MAX_HASH_FIELDS + 10; i++) {
      const status = Number(await r.eval(
        COUNT_SCRIPT, 0, capPrefix, "move_clicked", "farewell", `9.${i}.0`,
        "2026-12-18", ipMinute + 1, 86400, MAX_REQUESTS_PER_MINUTE, 20_000, "", MAX_REQUESTS_PER_IP_PER_MINUTE, MAX_HASH_FIELDS,
      ));
      assert.equal(status, 204);
    }
    assert.ok((await r.hlen(`${capPrefix}:totals`)) <= MAX_HASH_FIELDS, "totals hash never exceeds MAX_HASH_FIELDS");
    assert.ok((await r.hlen(`${capPrefix}:day:2026-12-18`)) <= MAX_HASH_FIELDS, "day hash never exceeds MAX_HASH_FIELDS");

    await r.set(`${prefix}:disabled`, "1");
    assert.equal(await store.count(valid, now), 410);
    await r.del(`${prefix}:disabled`);
    await r.set(`${prefix}:requests:${Math.floor(now / 60_000)}`, String(MAX_REQUESTS_PER_MINUTE));
    assert.equal(await store.count(valid, now), 429);
  } finally {
    const keys = await r.keys(`${namespace}:*`);
    if (keys.length) await r.del(...keys);
    r.disconnect();
  }
});
