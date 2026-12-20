import assert from "node:assert/strict";
import test from "node:test";
import { loadPlugins } from "../src/plugins/load.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" }, plugins: ["request-budget"] };

test("request-budget uses http.timeoutMs", async () => {
  const [budget] = await loadPlugins({ ...base, http: { ...base.http, timeoutMs: 1500 }, retry: { attempts: 2 } });
  assert.equal(budget.perAttemptMs, 1200);
  assert.equal(budget.totalMs, 2400);
  assert.equal(budget.classify(1200), "ok");
  assert.equal(budget.classify(1400), "slow");
  assert.equal(budget.classify(1501), "timeout");
});

test("request-budget keeps its defaults", async () => {
  const [budget] = await loadPlugins(base);
  assert.equal(budget.perAttemptMs, 8000);
  assert.equal(budget.totalMs, 24000);
});
