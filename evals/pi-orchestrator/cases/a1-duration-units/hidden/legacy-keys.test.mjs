import assert from "node:assert/strict";
import test from "node:test";
import { printConfigFile } from "../src/cli/print-config.mjs";
import { loadConfig } from "../src/config/load.mjs";
import { createHealthChecker } from "../src/health/checker.mjs";
import { createHttpClient } from "../src/http/client.mjs";
import { loadPlugins } from "../src/plugins/load.mjs";
import { createRetryPolicy } from "../src/retry/policy.mjs";

const legacy = {
  service: { name: "ledger-sync", environment: "prod" },
  http: { baseUrl: "https://ledger.example.test", timeout: 2.5 },
  retry: { attempts: 4, backoff: 0.5, maxBackoff: 1.5 },
  health: { interval: 20, timeout: 1.5 },
  plugins: ["request-budget"],
  requestBudget: { ratio: 0.5 }
};

test("legacy second keys keep their meaning in every component", async () => {
  const config = loadConfig(legacy);
  const calls = [];
  await createHttpClient(config, { transport: async (request) => { calls.push(request); return { status: 200 }; } }).get("/");
  assert.equal(calls[0].timeoutMs, 2500);
  assert.deepEqual(createRetryPolicy(config).schedule(), [500, 1000, 1500]);
  const scheduled = [];
  const probes = [];
  const checker = createHealthChecker(config, {
    probe: async (request) => { probes.push(request); return true; },
    clock: () => 0,
    scheduler: { every: (ms) => { scheduled.push(ms); } }
  });
  checker.start();
  await checker.check();
  assert.deepEqual(scheduled, [20000]);
  assert.equal(probes[0].timeoutMs, 1500);
});

test("the plugin reads legacy keys", async () => {
  const [budget] = await loadPlugins(legacy);
  assert.equal(budget.perAttemptMs, 1250);
  assert.equal(budget.totalMs, 5000);
});

test("print-config converts legacy keys to millisecond keys", () => {
  const lines = printConfigFile(JSON.stringify(legacy)).split("\n");
  assert.ok(lines.includes("http.timeoutMs = 2500"));
  assert.ok(lines.includes("retry.backoffMs = 500"));
  assert.ok(lines.includes("retry.maxBackoffMs = 1500"));
  assert.ok(lines.includes("health.intervalMs = 20000"));
  assert.ok(lines.includes("health.timeoutMs = 1500"));
  assert.deepEqual(lines.filter((line) => /^(http\.timeout|retry\.backoff|retry\.maxBackoff|health\.interval|health\.timeout) =/.test(line)), []);
});
