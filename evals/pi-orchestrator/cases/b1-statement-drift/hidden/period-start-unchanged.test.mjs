import assert from "node:assert/strict";
import test from "node:test";
import { buildStatement } from "../src/index.mjs";
import { expected, fixtureAccount, fixtureStore, storeOf } from "./data/load.mjs";

const PINE = { id: "PINE-1", offsetMinutes: 0 };

test("an entry at the exact period start is in the period and not in the opening balance", () => {
  const store = storeOf("PINE-1", [
    ["P-1", Date.UTC(2026, 3, 30, 23, 59, 59, 999), "charge", 1000],
    ["P-2", Date.UTC(2026, 4, 1), "charge", 200],
    ["P-3", Date.UTC(2026, 5, 1), "charge", 30]
  ]);
  const may = buildStatement(store, PINE, "2026-05");
  assert.equal(may.opening, 1000);
  assert.deepEqual(may.lines.map((line) => line.id), ["P-2"]);
  assert.equal(may.closing, 1200);
  const june = buildStatement(store, PINE, "2026-06");
  assert.equal(june.opening, 1200);
  assert.deepEqual(june.lines.map((line) => line.id), ["P-3"]);
});

test("the CEDAR-1 entry at the start of May stays in the May statement", () => {
  const statement = buildStatement(fixtureStore(), fixtureAccount("CEDAR-1"), "2026-05");
  assert.equal(statement.opening, expected.cedarMayOpening);
  assert.equal(statement.lines[0].id, expected.cedarStartEntry);
  assert.equal(statement.lines[0].day, "2026-05-01");
});
