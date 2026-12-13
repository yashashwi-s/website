import test from "node:test";
import assert from "node:assert/strict";
import { makeMigrationHandler, validateMigrationEvent, migrationSettings, MAX_BODY_BYTES } from "../lib/arras-migration-handler.mjs";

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

test("accepts exactly the two events the direct app sends", () => {
  assert.deepEqual(validateMigrationEvent(valid), valid);
  for (const source of ["farewell", "banner", "menu"]) assert.ok(validateMigrationEvent({ ...valid, source }));
  assert.ok(validateMigrationEvent({ event: "migration_completed", source: "handoff", version: "2.6.0" }));
  for (const bad of [
    { ...valid, source: "handoff" }, { event: "migration_completed", source: "menu", version: "2.6.0" },
    { ...valid, event: "other" }, { ...valid, version: "2.6" }, { ...valid, version: "x.y.z" }, { ...valid, version: 2 },
    { ...valid, install_id: "abc" }, { event: "move_clicked", source: "menu" }, [], null, "move_clicked",
  ]) assert.equal(validateMigrationEvent(bad), null, JSON.stringify(bad));
});

test("counts a valid event and rejects everything else before storage", async () => {
  const { POST, calls } = handler();
  assert.equal((await POST(request(valid))).status, 204);
  assert.deepEqual(calls, [valid]);
  assert.equal((await POST(request({ ...valid, extra: 1 }))).status, 422);
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal((await POST(request(valid, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await POST(request(valid, { "content-encoding": "gzip" }))).status, 415);
  assert.equal((await POST(request(valid, { origin: "https://example.com" }))).status, 403);
  assert.equal((await POST(request(valid, {}, "http://127.0.0.1:3000/api/migration/v1?x=1"))).status, 403);
  assert.equal((await POST(request({ ...valid, pad: "x".repeat(MAX_BODY_BYTES) }))).status, 413);
  assert.equal(calls.length, 1);
});

test("honours the kill switch, budgets and storage failures", async () => {
  assert.equal((await handler({}, { enabled: false }).POST(request(valid))).status, 410);
  assert.equal((await handler({ count: async () => 429 }).POST(request(valid))).status, 429);
  assert.equal((await handler({ count: async () => 410 }).POST(request(valid))).status, 410);
  assert.equal((await handler({ count: async () => { throw new Error("down"); } }).POST(request(valid))).status, 503);
  assert.equal((await handler({ configured: false }).POST(request(valid))).status, 204);
  assert.equal(migrationSettings({}).enabled, true);
  assert.equal(migrationSettings({ ARRAS_MIGRATION_DISABLED: "1" }).enabled, false);
});

const url = process.env.ARRAS_TELEMETRY_TEST_REDIS_URL;
test("Redis counts, retention, kill switch and budgets", { skip: !url }, async () => {
  const { default: Redis } = await import("ioredis");
  const { makeMigrationStore, MAX_REQUESTS_PER_MINUTE } = await import("../lib/arras-migration-handler.mjs");
  const namespace = `test:migration:${Date.now()}`;
  const prefix = `${namespace}:development`;
  const store = makeMigrationStore({ redisURL: url, environment: "development" }, namespace);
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
    await r.set(`${prefix}:disabled`, "1");
    assert.equal(await store.count(valid, now), 410);
    await r.del(`${prefix}:disabled`);
    await r.set(`${prefix}:requests:${Math.floor(now / 60_000)}`, String(MAX_REQUESTS_PER_MINUTE));
    assert.equal(await store.count(valid, now), 429);
    assert.equal((await r.hgetall(`${prefix}:totals`)).move_clicked, "1", "rejected requests are not counted");
  } finally {
    const keys = await r.keys(`${namespace}:*`);
    if (keys.length) await r.del(...keys);
    r.disconnect();
  }
});
