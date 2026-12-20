import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../src/config/load.mjs";
import { createRetryPolicy } from "../src/retry/policy.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

test("the retry schedule uses millisecond keys", () => {
  const policy = createRetryPolicy(loadConfig({ ...base, retry: { attempts: 5, backoffMs: 250, maxBackoffMs: 1200 } }));
  assert.deepEqual(policy.schedule(), [250, 500, 1000, 1200]);
});

test("retries sleep for the millisecond delays", async () => {
  const policy = createRetryPolicy(loadConfig({ ...base, retry: { attempts: 3, backoffMs: 40 } }));
  const sleeps = [];
  const result = await policy.run(
    async (attempt) => {
      if (attempt < 3) throw Object.assign(new Error("busy"), { retryable: true });
      return "done";
    },
    { sleep: async (ms) => { sleeps.push(ms); } }
  );
  assert.equal(result, "done");
  assert.deepEqual(sleeps, [40, 80]);
});

test("the default cap applies to a millisecond backoff", () => {
  const policy = createRetryPolicy(loadConfig({ ...base, retry: { attempts: 7, backoffMs: 1000 } }));
  assert.deepEqual(policy.schedule(), [1000, 2000, 4000, 8000, 16000, 30000]);
});
