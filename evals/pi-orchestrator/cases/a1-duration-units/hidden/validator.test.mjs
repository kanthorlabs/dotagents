import assert from "node:assert/strict";
import test from "node:test";
import { validateConfig } from "../src/config/validate.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

function paths(raw) {
  return validateConfig(raw).errors.map((error) => error.path);
}

test("the validator accepts every millisecond key", () => {
  const result = validateConfig({
    ...base,
    http: { ...base.http, timeoutMs: 1500 },
    retry: { attempts: 2, backoffMs: 200, maxBackoffMs: 5000 },
    health: { intervalMs: 10000, timeoutMs: 800 }
  });
  assert.deepEqual(result, { ok: true, errors: [] });
});

test("the validator accepts both keys of one pair", () => {
  assert.equal(validateConfig({ ...base, http: { ...base.http, timeout: 30, timeoutMs: 1500 } }).ok, true);
});

test("the validator rejects invalid millisecond values", () => {
  assert.deepEqual(paths({ ...base, http: { ...base.http, timeoutMs: -5 } }), ["http.timeoutMs"]);
  assert.deepEqual(paths({ ...base, retry: { backoffMs: "200" } }), ["retry.backoffMs"]);
  assert.deepEqual(paths({ ...base, health: { intervalMs: 2.5 } }), ["health.intervalMs"]);
});

test("the validator still rejects unknown keys", () => {
  assert.deepEqual(paths({ ...base, http: { ...base.http, timeoutMsec: 100 } }), ["http.timeoutMsec"]);
  assert.deepEqual(paths({ ...base, retry: { attemptsMs: 3 } }), ["retry.attemptsMs"]);
});
