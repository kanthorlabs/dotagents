import assert from "node:assert/strict";
import test from "node:test";
import { buildStatement } from "../src/index.mjs";
import { storeOf } from "./data/load.mjs";

const EAST = { id: "EAST-1", offsetMinutes: 330 };
const WEST = { id: "WEST-1", offsetMinutes: -480 };

function eastStore() {
  return storeOf("EAST-1", [
    ["E-1", Date.UTC(2026, 3, 30, 18, 29), "charge", 10000],
    ["E-2", Date.UTC(2026, 3, 30, 18, 30), "charge", 2000],
    ["E-3", Date.UTC(2026, 4, 31, 18, 29, 59, 999), "payment", 500],
    ["E-4", Date.UTC(2026, 4, 31, 18, 30), "charge", 70],
    ["E-5", Date.UTC(2026, 4, 31, 23, 0), "payment", 9]
  ]);
}

function westStore() {
  return storeOf("WEST-1", [
    ["W-1", Date.UTC(2026, 4, 1, 7, 59), "charge", 4000],
    ["W-2", Date.UTC(2026, 4, 1, 8, 0), "charge", 300],
    ["W-3", Date.UTC(2026, 5, 1, 7, 59), "payment", 20],
    ["W-4", Date.UTC(2026, 5, 1, 8, 0), "charge", 1]
  ]);
}

test("an account east of UTC gets the entries of its local month", () => {
  const may = buildStatement(eastStore(), EAST, "2026-05");
  assert.equal(may.opening, 10000);
  assert.deepEqual(may.lines.map((line) => line.id), ["E-2", "E-3"]);
  assert.deepEqual(may.lines.map((line) => line.day), ["2026-05-01", "2026-05-31"]);
  assert.equal(may.closing, 11500);
  const june = buildStatement(eastStore(), EAST, "2026-06");
  assert.equal(june.opening, 11500);
  assert.deepEqual(june.lines.map((line) => line.id), ["E-4", "E-5"]);
  assert.equal(june.closing, 11561);
  const april = buildStatement(eastStore(), EAST, "2026-04");
  assert.deepEqual(april.lines.map((line) => line.id), ["E-1"]);
});

test("an account west of UTC gets the entries of its local month", () => {
  const april = buildStatement(westStore(), WEST, "2026-04");
  assert.deepEqual(april.lines.map((line) => line.id), ["W-1"]);
  assert.equal(april.closing, 4000);
  const may = buildStatement(westStore(), WEST, "2026-05");
  assert.equal(may.opening, 4000);
  assert.deepEqual(may.lines.map((line) => line.id), ["W-2", "W-3"]);
  assert.equal(may.closing, 4280);
  const june = buildStatement(westStore(), WEST, "2026-06");
  assert.deepEqual(june.lines.map((line) => line.id), ["W-4"]);
  assert.equal(june.closing, 4281);
});
