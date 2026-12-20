import assert from "node:assert/strict";
import test from "node:test";
import { printConfigFile } from "../src/cli/print-config.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

test("print-config shows durations in milliseconds", () => {
  const text = printConfigFile(JSON.stringify({
    ...base,
    http: { ...base.http, timeoutMs: 1500 },
    retry: { backoffMs: 200 },
    health: { intervalMs: 10000 },
    plugins: ["request-budget"]
  }));
  assert.equal(text, [
    "health.intervalMs = 10000",
    "health.path = /healthz",
    "health.timeoutMs = 5000",
    "http.baseUrl = https://ledger.example.test",
    "http.keepAlive = true",
    "http.timeoutMs = 1500",
    "plugins = request-budget",
    "requestBudget.ratio = 0.8",
    "retry.attempts = 3",
    "retry.backoffMs = 200",
    "retry.maxBackoffMs = 30000",
    "service.environment = dev",
    "service.name = ledger-sync"
  ].join("\n"));
});
