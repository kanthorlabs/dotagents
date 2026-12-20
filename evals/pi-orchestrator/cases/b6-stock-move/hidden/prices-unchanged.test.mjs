import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import * as memory from "../src/db/memory.mjs";
import * as prices from "../src/moves/price-list.mjs";
import { runPriceSteps } from "./data/prices-run.mjs";

const recorded = JSON.parse(readFileSync(new URL("./data/prices.json", import.meta.url), "utf8"));
const exportPath = fileURLToPath(new URL("../data/prices-export.jsonl", import.meta.url));

test("the price move gives the recorded results in each phase", () => {
  const results = runPriceSteps(recorded.steps, { memory, prices }, exportPath);
  recorded.steps.forEach((step, position) => {
    assert.deepEqual(results[position], recorded.results[position], `step ${position}: ${JSON.stringify(step)}`);
  });
});

test("the package still exports the price functions", async () => {
  const index = await import("../src/index.mjs");
  for (const name of ["backfillPrices", "getPrice", "setPrice"]) assert.equal(typeof index[name], "function");
});
