import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { adjustmentsReport } from "../src/reports/adjustments.mjs";
import { lowStockReport } from "../src/reports/low-stock.mjs";
import { valuationReport } from "../src/reports/valuation.mjs";
import { OTHER_INPUTS } from "./data/gen.mjs";

const recorded = JSON.parse(readFileSync(new URL("./data/others.json", import.meta.url), "utf8"));
const reports = { "low-stock": lowStockReport, adjustments: adjustmentsReport, valuation: valuationReport };

for (const [name, report] of Object.entries(reports)) {
  test(`the ${name} report gives the recorded texts for 20 seeded inputs`, () => {
    const { seeds, texts } = recorded[name];
    assert.equal(seeds.length, 20);
    seeds.forEach((seed, index) => {
      const { input, options } = OTHER_INPUTS[name](seed);
      assert.equal(report(input, options), texts[index]);
    });
  });
}
