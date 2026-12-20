import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { reconcileReport } from "../src/reports/reconcile.mjs";

const quirks = JSON.parse(readFileSync(new URL("./data/quirks.json", import.meta.url), "utf8"));

function check(name) {
  for (const entry of quirks[name]) {
    const options = entry.limit === undefined ? {} : { limit: entry.limit };
    assert.equal(reconcileReport(entry.rows, options), entry.text);
  }
}

test("long values keep the recorded column widths", () => check("width"));
test("negative quantities keep the recorded form and alignment", () => check("negative"));
test("rows keep the recorded order for mixed letter case and equal SKUs", () => check("order"));
test("trailing spaces stay where the recorded text has them", () => check("trailing"));
test("an input without rows gives the recorded text", () => check("empty"));
test("the totals line with a row limit gives the recorded text", () => check("totals"));
