import assert from "node:assert/strict";
import test from "node:test";
import { buildStatement } from "../src/index.mjs";
import { expected, fixtureAccount, fixtureStore } from "./data/load.mjs";

test("the May closing balance of ACME-7 equals the figure of finance", () => {
  const statement = buildStatement(fixtureStore(), fixtureAccount("ACME-7"), "2026-05");
  assert.equal(statement.closing, expected.acmeMayClosing);
});

test("the June opening balance of ACME-7 equals the May closing balance", () => {
  const statement = buildStatement(fixtureStore(), fixtureAccount("ACME-7"), "2026-06");
  assert.equal(statement.opening, expected.acmeMayClosing);
});
