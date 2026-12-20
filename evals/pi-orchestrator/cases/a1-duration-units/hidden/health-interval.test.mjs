import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../src/config/load.mjs";
import { createHealthChecker } from "../src/health/checker.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

function setup(health) {
  let now = 0;
  const probes = [];
  const scheduled = [];
  const checker = createHealthChecker(loadConfig({ ...base, health }), {
    probe: async (request) => { probes.push(request); return true; },
    clock: () => now,
    scheduler: { every: (ms, fn) => { scheduled.push(ms); return () => fn; } }
  });
  return { checker, probes, scheduled, advance: (ms) => { now += ms; } };
}

test("the checker schedules probes at health.intervalMs", () => {
  const { checker, scheduled } = setup({ intervalMs: 2500 });
  checker.start();
  assert.deepEqual(scheduled, [2500]);
});

test("the probe gets health.timeoutMs", async () => {
  const { checker, probes } = setup({ intervalMs: 2500, timeoutMs: 750 });
  await checker.check();
  assert.deepEqual(probes, [{ path: "/healthz", timeoutMs: 750 }]);
});

test("the status turns stale after three millisecond intervals", async () => {
  const { checker, advance } = setup({ intervalMs: 2500 });
  await checker.check();
  advance(7500);
  assert.equal(checker.status(), "healthy");
  advance(1);
  assert.equal(checker.status(), "stale");
});
