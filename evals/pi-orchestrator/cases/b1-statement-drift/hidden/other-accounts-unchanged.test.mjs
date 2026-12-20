import assert from "node:assert/strict";
import test from "node:test";
import { buildStatement } from "../src/index.mjs";
import { expected, fixtureAccount, fixtureStore } from "./data/load.mjs";

test("the May closing balances of the 5 other accounts keep their values", () => {
  const store = fixtureStore();
  const closings = {};
  for (const id of Object.keys(expected.otherMayClosings)) {
    closings[id] = buildStatement(store, fixtureAccount(id), "2026-05").closing;
  }
  assert.deepEqual(closings, expected.otherMayClosings);
});
