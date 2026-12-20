import assert from "node:assert/strict";
import test from "node:test";
import { importLedger, parseAmount } from "../src/index.mjs";
import { expected } from "./data/load.mjs";

test("the import gives the same cents for 40 decimal texts", () => {
  assert.equal(expected.importTexts.length, 40);
  const actual = expected.importTexts.map(([text]) => [text, parseAmount(text)]);
  assert.deepEqual(actual, expected.importTexts);
});

test("a ledger row gets the same cents as the conversion", () => {
  const rows = expected.importTexts.map(([text], index) => JSON.stringify({
    id: `T-${index}`,
    account: "PINE-1",
    at: "2026-03-02T08:00:00.000Z",
    kind: "charge",
    amount: text,
    memo: "conversion"
  }));
  const entries = importLedger(rows.join("\n"));
  assert.deepEqual(entries.map((entry) => entry.amount), expected.importTexts.map(([, cents]) => cents));
});
