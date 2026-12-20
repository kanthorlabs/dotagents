import assert from "node:assert/strict";
import test from "node:test";
import { createEntry, createStore, formatCents, importLedger, signedAmount } from "../src/index.mjs";
import { basisPoints, divRoundHalfUp, roundToUnit } from "../src/lib/money.mjs";

const ROWS = [
  { id: "L-1", account: "OAK-1", at: "2026-03-02T08:00:00.000Z", kind: "charge", amount: "120.50", memo: "Invoice 2026-0101" },
  { id: "L-2", account: "OAK-1", at: "2026-03-05T10:30:00.000Z", kind: "payment", amount: "100.00", memo: "Bank transfer" },
  { id: "L-3", account: "OAK-1", at: "2026-03-09T16:45:00.000Z", kind: "refund", amount: "20", memo: "Refund of an overpayment" }
];

test("the import reads 3 rows", () => {
  const entries = importLedger(ROWS.map((row) => JSON.stringify(row)).join("\n"));
  assert.deepEqual(entries.map((entry) => entry.amount), [12050, 10000, 2000]);
  assert.deepEqual(entries.map((entry) => entry.accountId), ["OAK-1", "OAK-1", "OAK-1"]);
  assert.equal(entries[0].at, Date.UTC(2026, 2, 2, 8));
  assert.equal(entries[2].memo, "Refund of an overpayment");
});

test("the import rejects an amount that is not decimal text", () => {
  const row = { ...ROWS[0], amount: "12,50" };
  assert.throws(() => importLedger(JSON.stringify(row)), TypeError);
});

test("a charge and a refund raise the balance and a payment lowers it", () => {
  const [charge, payment, refund] = importLedger(ROWS.map((row) => JSON.stringify(row)).join("\n"));
  assert.equal(signedAmount(charge), 12050);
  assert.equal(signedAmount(payment), -10000);
  assert.equal(signedAmount(refund), 2000);
});

test("the store sorts the entries of an account and rejects a duplicate id", () => {
  const store = createStore();
  store.add(createEntry({ id: "B", accountId: "OAK-1", at: 2000, kind: "charge", amount: 500 }));
  store.add(createEntry({ id: "C", accountId: "OAK-1", at: 1000, kind: "payment", amount: 300 }));
  store.add(createEntry({ id: "A", accountId: "OAK-1", at: 2000, kind: "charge", amount: 100 }));
  store.add(createEntry({ id: "D", accountId: "ELM-2", at: 1500, kind: "charge", amount: 900 }));
  assert.deepEqual(store.forAccount("OAK-1").map((entry) => entry.id), ["C", "A", "B"]);
  assert.deepEqual(store.accountIds(), ["ELM-2", "OAK-1"]);
  assert.equal(store.size, 4);
  assert.throws(() => store.add(createEntry({ id: "A", accountId: "ELM-2", at: 1, kind: "charge", amount: 1 })), RangeError);
});

test("an entry needs an id, an account, a kind, an instant and an amount", () => {
  const valid = { id: "E-1", accountId: "OAK-1", at: 1000, kind: "charge", amount: 500 };
  assert.equal(createEntry(valid).memo, "");
  assert.throws(() => createEntry({ ...valid, id: "" }), TypeError);
  assert.throws(() => createEntry({ ...valid, kind: undefined }), TypeError);
  assert.throws(() => createEntry({ ...valid, at: 10.5 }), TypeError);
  assert.throws(() => createEntry({ ...valid, amount: -1 }), RangeError);
  assert.throws(() => createEntry({ ...valid, amount: 0.5 }), RangeError);
});

test("money text has 2 decimals and thousands separators", () => {
  assert.equal(formatCents(0), "0.00");
  assert.equal(formatCents(5), "0.05");
  assert.equal(formatCents(123456789), "1,234,567.89");
  assert.equal(formatCents(-250050), "-2,500.50");
});

test("the division helpers round to the nearest integer", () => {
  assert.equal(divRoundHalfUp(7, 2), 4);
  assert.equal(divRoundHalfUp(10, 4), 3);
  assert.equal(divRoundHalfUp(9, 4), 2);
  assert.equal(basisPoints(150000, 290), 4350);
  assert.equal(roundToUnit(12349), 12300);
  assert.equal(roundToUnit(12350), 12400);
});
