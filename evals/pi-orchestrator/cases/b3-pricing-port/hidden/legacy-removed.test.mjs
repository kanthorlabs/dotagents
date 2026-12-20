import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { readData } from "./data/load.mjs";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const LEGACY = fileURLToPath(new URL("../src/pricing/legacy.mjs", import.meta.url));

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}${entry.name}`;
    if (entry.isDirectory()) return sourceFiles(`${path}/`);
    return /\.(mjs|js|cjs)$/.test(entry.name) ? [path] : [];
  });
}

test("the legacy module is gone", () => {
  assert.ok(!existsSync(LEGACY));
});

test("no source file imports the legacy module", () => {
  const importers = sourceFiles(SRC).filter((path) => /(from\s*|import\s*\(?\s*|require\s*\(\s*)["'`][^"'`]*legacy(\.mjs)?["'`]/.test(readFileSync(path, "utf8")));
  assert.deepEqual(importers, []);
});

test("the index still exports each public name", async () => {
  const api = await import("../src/index.mjs");
  const missing = readData("exports.json").filter((name) => !Object.hasOwn(api, name));
  assert.deepEqual(missing, []);
  assert.equal(typeof api.quote, "function");
  assert.equal(typeof api.validateOrder, "function");
  assert.throws(() => api.validateOrder({ region: "US", currency: "USD", lines: [], shipping: { method: "pickup", weightGrams: 0 } }));
});
