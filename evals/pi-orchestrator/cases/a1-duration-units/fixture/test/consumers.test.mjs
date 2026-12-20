import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../src/config/load.mjs";
import { createHealthChecker } from "../src/health/checker.mjs";
import { createHttpClient } from "../src/http/client.mjs";
import { createRetryPolicy } from "../src/retry/policy.mjs";

const minimal = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

test("the http client sends the default timeout", async () => {
  const calls = [];
  const client = createHttpClient(loadConfig(minimal), { transport: async (request) => { calls.push(request); return { status: 200 }; } });
  await client.get("/accounts");
  assert.equal(calls[0].url, "https://ledger.example.test/accounts");
  assert.equal(calls[0].timeoutMs, 10000);
});

test("the retry policy doubles the delay", () => {
  const policy = createRetryPolicy(loadConfig({ ...minimal, retry: { attempts: 4, backoff: 2 } }));
  assert.deepEqual(policy.schedule(), [2000, 4000, 8000]);
});

test("the health checker reports healthy after a good probe", async () => {
  const checker = createHealthChecker(loadConfig(minimal), { probe: async () => true, clock: () => 0, scheduler: null });
  assert.equal(await checker.check(), "healthy");
});
