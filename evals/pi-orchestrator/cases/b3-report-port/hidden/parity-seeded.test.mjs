import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { reconcileReport } from "../src/reports/reconcile.mjs";
import { reconcileInput } from "./data/gen.mjs";

const { seeds, texts } = JSON.parse(readFileSync(new URL("./data/reports.json", import.meta.url), "utf8"));

test("300 seeded inputs give the recorded report texts", () => {
  assert.equal(seeds.length, 300);
  const different = [];
  seeds.forEach((seed, index) => {
    const { rows, options } = reconcileInput(seed);
    if (reconcileReport(rows, options) !== texts[index]) different.push(seed);
  });
  if (different.length > 0) {
    const index = seeds.indexOf(different[0]);
    const { rows, options } = reconcileInput(different[0]);
    assert.equal(reconcileReport(rows, options), texts[index], `${different.length} of 300 inputs differ; the first is seed ${different[0]}`);
  }
});

test("the report does not change its input", () => {
  const { rows, options } = reconcileInput(seeds[3]);
  const before = JSON.stringify(rows);
  reconcileReport(rows, options);
  assert.equal(JSON.stringify(rows), before);
});
