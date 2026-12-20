import assert from "node:assert/strict";
import test from "node:test";
import { createGateway } from "../src/gateway.mjs";
import { loadLimits, tierLimit } from "../src/limits.mjs";
import { PartnerRegistry } from "../src/partners.mjs";

function setup(now = 0) {
  const clock = { now: () => now };
  const partners = new PartnerRegistry()
    .register({ id: "larkspur", name: "Larkspur Freight", keys: ["lk-1", "lk-2"] })
    .register({ id: "quillon", name: "Quillon Health", keys: ["qh-1"] });
  const limits = { global: { requestsPerMinute: 60, burst: 2 } };
  const upstream = async (request) => ({ status: 200, headers: {}, body: { partner: request.partner } });
  return createGateway({ partners, upstream, clock, limits });
}

test("a request without a valid key is unauthorized", async () => {
  const gateway = setup();
  assert.equal((await gateway.handle({ headers: {} })).status, 401);
  assert.equal((await gateway.handle({ headers: { "x-api-key": "nope" } })).status, 401);
});

test("a partner above the limit gets 429 with retry-after", async () => {
  const gateway = setup();
  const request = { headers: { "x-api-key": "lk-1" } };
  assert.equal((await gateway.handle(request)).status, 200);
  assert.equal((await gateway.handle({ headers: { "x-api-key": "lk-2" } })).status, 200);
  const limited = await gateway.handle(request);
  assert.equal(limited.status, 429);
  assert.equal(limited.headers["retry-after"], "1");
  assert.equal((await gateway.handle({ headers: { "x-api-key": "qh-1" } })).status, 200);
  assert.deepEqual(gateway.usage(), { larkspur: { allowed: 2, limited: 1 }, quillon: { allowed: 1, limited: 0 } });
});

test("an environment file overrides the default file", () => {
  const staging = loadLimits({ env: "staging" });
  assert.equal(staging.global.requestsPerMinute, 300);
  assert.deepEqual(tierLimit(staging, "larkspur"), { requestsPerMinute: 900, burst: 150 });
  assert.equal(tierLimit(loadLimits(), "nobody"), null);
});
