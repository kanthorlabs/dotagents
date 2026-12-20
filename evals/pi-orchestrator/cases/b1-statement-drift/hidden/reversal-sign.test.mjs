import assert from "node:assert/strict";
import test from "node:test";
import { buildStatement } from "../src/index.mjs";
import { expected, fixtureAccount, fixtureStore, storeOf } from "./data/load.mjs";

const PINE = { id: "PINE-1", offsetMinutes: 0 };

test("a refund reversal lowers the balance by its amount", () => {
  const store = storeOf("PINE-1", [
    ["P-1", Date.UTC(2026, 2, 2, 9), "charge", 50000],
    ["P-2", Date.UTC(2026, 2, 4, 9), "payment", 50000],
    ["P-3", Date.UTC(2026, 2, 8, 9), "refund", 8000],
    ["P-4", Date.UTC(2026, 2, 15, 9), "refund-reversal", 8000]
  ]);
  const statement = buildStatement(store, PINE, "2026-03");
  assert.deepEqual(statement.lines.map((line) => line.amount), [50000, -50000, 8000, -8000]);
  assert.deepEqual(statement.lines.map((line) => line.balance), [50000, 0, 8000, 0]);
  assert.equal(statement.closing, 0);
  assert.equal(statement.debits, 58000);
  assert.equal(statement.credits, 58000);
});

test("a refund reversal before the month lowers the opening balance", () => {
  const store = storeOf("PINE-1", [
    ["P-1", Date.UTC(2026, 1, 20, 9), "refund-reversal", 2500],
    ["P-2", Date.UTC(2026, 2, 3, 9), "charge", 10000]
  ]);
  const statement = buildStatement(store, PINE, "2026-03");
  assert.equal(statement.opening, -2500);
  assert.equal(statement.closing, 7500);
});

test("the April statement of BOREAL has the balance that the kinds give", () => {
  const statement = buildStatement(fixtureStore(), fixtureAccount("BOREAL"), "2026-04");
  assert.equal(statement.closing, expected.borealAprilClosing);
});
