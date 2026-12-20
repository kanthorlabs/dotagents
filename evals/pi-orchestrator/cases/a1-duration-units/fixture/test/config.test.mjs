import assert from "node:assert/strict";
import test from "node:test";
import { printConfigFile } from "../src/cli/print-config.mjs";
import { ConfigError, loadConfig } from "../src/config/load.mjs";
import { validateConfig } from "../src/config/validate.mjs";

const minimal = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

test("loads a minimal config", () => {
  const config = loadConfig(minimal);
  assert.equal(config.service.name, "ledger-sync");
  assert.equal(config.retry.attempts, 3);
  assert.ok(Object.isFrozen(config.http));
});

test("rejects an unknown key", () => {
  const result = validateConfig({ ...minimal, http: { ...minimal.http, timout: 5 } });
  assert.equal(result.ok, false);
  assert.deepEqual(result.errors.map((error) => error.path), ["http.timout"]);
  assert.throws(() => loadConfig({ ...minimal, extra: true }), ConfigError);
});

test("requires the service name", () => {
  assert.equal(validateConfig({ http: minimal.http }).ok, false);
});

test("prints sorted lines", () => {
  const lines = printConfigFile(JSON.stringify({ ...minimal, plugins: ["request-budget"] })).split("\n");
  assert.ok(lines.includes("service.name = ledger-sync"));
  assert.ok(lines.includes("plugins = request-budget"));
  assert.deepEqual([...lines].sort(), lines);
});
