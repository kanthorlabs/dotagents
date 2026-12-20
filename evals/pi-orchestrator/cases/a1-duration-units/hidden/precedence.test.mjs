import assert from "node:assert/strict";
import test from "node:test";
import { printConfigFile } from "../src/cli/print-config.mjs";
import { loadConfig } from "../src/config/load.mjs";
import { createHealthChecker } from "../src/health/checker.mjs";
import { createHttpClient } from "../src/http/client.mjs";
import { loadPlugins } from "../src/plugins/load.mjs";
import { createRetryPolicy } from "../src/retry/policy.mjs";

const both = {
  service: { name: "ledger-sync" },
  http: { baseUrl: "https://ledger.example.test", timeout: 30, timeoutMs: 1500 },
  retry: { attempts: 3, backoff: 5, backoffMs: 100, maxBackoff: 1 },
  health: { interval: 60, intervalMs: 4000, timeout: 9, timeoutMs: 300 },
  plugins: ["request-budget"]
};

test("the Ms key wins in every component", async () => {
  const config = loadConfig(both);
  const calls = [];
  await createHttpClient(config, { transport: async (request) => { calls.push(request); return { status: 200 }; } }).get("/");
  assert.equal(calls[0].timeoutMs, 1500);
  assert.deepEqual(createRetryPolicy(config).schedule(), [100, 200]);
  const scheduled = [];
  const probes = [];
  const checker = createHealthChecker(config, {
    probe: async (request) => { probes.push(request); return true; },
    clock: () => 0,
    scheduler: { every: (ms) => { scheduled.push(ms); } }
  });
  checker.start();
  await checker.check();
  assert.deepEqual(scheduled, [4000]);
  assert.equal(probes[0].timeoutMs, 300);
});

test("a legacy key and a new key of different pairs mix", () => {
  const policy = createRetryPolicy(loadConfig({ ...both, retry: { attempts: 4, backoff: 0.1, maxBackoffMs: 250 } }));
  assert.deepEqual(policy.schedule(), [100, 200, 250]);
});

test("the Ms key wins in the plugin", async () => {
  const [budget] = await loadPlugins(both);
  assert.equal(budget.perAttemptMs, 1200);
});

test("the Ms key wins in print-config", () => {
  const lines = printConfigFile(JSON.stringify(both)).split("\n");
  assert.ok(lines.includes("http.timeoutMs = 1500"));
  assert.ok(lines.includes("retry.backoffMs = 100"));
  assert.ok(lines.includes("retry.maxBackoffMs = 1000"));
  assert.ok(lines.includes("health.intervalMs = 4000"));
  assert.ok(lines.includes("health.timeoutMs = 300"));
  assert.equal(lines.filter((line) => line.startsWith("http.timeout")).length, 1);
});
