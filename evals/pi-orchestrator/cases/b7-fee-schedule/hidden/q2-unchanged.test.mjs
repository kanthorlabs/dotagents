import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { settle } from "../src/index.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const io = {
  readFile: (path) => readFileSync(path, "utf8"),
  readdir: (path) => readdirSync(path).sort()
};
const recorded = JSON.parse(readFileSync(new URL("./data/q2.json", import.meta.url), "utf8"));
const merchants = JSON.parse(io.readFile(`${ROOT}data/merchants.json`));
const activity = JSON.parse(io.readFile(`${ROOT}data/activity-${recorded.day}.json`));

function settleOn(day) {
  return settle({ io, configDir: `${ROOT}config`, day, merchants, activity }).map((row) => ({
    merchantId: row.merchantId,
    tier: row.tier,
    schedule: row.schedule,
    rateCard: row.rateCard ?? null,
    fee: row.fee,
    payout: row.payout
  }));
}

test("the settlement of 15 June 2026 gives the recorded amounts for all 4 tiers", () => {
  assert.deepEqual(new Set(recorded.rows.map((row) => row.tier)).size, 4);
  assert.deepEqual(settleOn(recorded.day), recorded.rows);
});

test("the first day and the last day of the quarter use the Q2 schedule", () => {
  assert.deepEqual(settleOn("2026-04-01"), recorded.rows);
  assert.deepEqual(settleOn("2026-06-30"), recorded.rows);
});
