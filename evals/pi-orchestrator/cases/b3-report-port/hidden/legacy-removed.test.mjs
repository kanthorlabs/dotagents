import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const src = fileURLToPath(new URL("../src", import.meta.url));
const legacy = join(src, "reconcile", "legacy-report.mjs");

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : [path];
  });
}

test("the legacy report module is gone", () => {
  assert.ok(!existsSync(legacy));
});

test("no source file refers to the legacy report module", () => {
  const users = sourceFiles(src).filter((path) => path !== legacy && readFileSync(path, "utf8").includes("legacy-report"));
  assert.deepEqual(users, []);
});

test("the package still exports the reconcile report", async () => {
  const index = await import("../src/index.mjs");
  assert.equal(typeof index.reconcileReport, "function");
  assert.equal(typeof index.renderTable, "function");
});
