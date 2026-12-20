import assert from "node:assert/strict";
import test from "node:test";
import { main } from "../src/cli/statement.mjs";
import { buildStatement, createEntry, createStore, renderStatement } from "../src/index.mjs";

const OAK = { id: "OAK-1", name: "Oak Supplies", offsetMinutes: 0, status: "active" };

function marchStore() {
  const store = createStore();
  store.addAll([
    createEntry({ id: "E-1", accountId: "OAK-1", at: Date.UTC(2026, 1, 10, 9), kind: "charge", amount: 40000, memo: "Invoice 2026-0088" }),
    createEntry({ id: "E-2", accountId: "OAK-1", at: Date.UTC(2026, 1, 20, 9), kind: "payment", amount: 25000, memo: "Bank transfer" }),
    createEntry({ id: "E-3", accountId: "OAK-1", at: Date.UTC(2026, 2, 3, 12), kind: "charge", amount: 12050, memo: "Invoice 2026-0101" }),
    createEntry({ id: "E-4", accountId: "OAK-1", at: Date.UTC(2026, 2, 12, 15), kind: "payment", amount: 20000, memo: "Bank transfer" }),
    createEntry({ id: "E-5", accountId: "OAK-1", at: Date.UTC(2026, 2, 18, 8), kind: "refund", amount: 2000, memo: "Refund of an overpayment" }),
    createEntry({ id: "E-6", accountId: "OAK-1", at: Date.UTC(2026, 3, 2, 8), kind: "charge", amount: 7000, memo: "Invoice 2026-0140" }),
    createEntry({ id: "E-7", accountId: "ELM-2", at: Date.UTC(2026, 2, 7, 8), kind: "charge", amount: 99900, memo: "Invoice 2026-0102" })
  ]);
  return store;
}

test("a statement has the opening balance, the lines of the month and the closing balance", () => {
  const statement = buildStatement(marchStore(), OAK, "2026-03");
  assert.equal(statement.opening, 15000);
  assert.deepEqual(statement.lines.map((line) => line.id), ["E-3", "E-4", "E-5"]);
  assert.deepEqual(statement.lines.map((line) => line.amount), [12050, -20000, 2000]);
  assert.deepEqual(statement.lines.map((line) => line.balance), [27050, 7050, 9050]);
  assert.equal(statement.debits, 14050);
  assert.equal(statement.credits, 20000);
  assert.equal(statement.closing, 9050);
});

test("the closing balance of a month is the opening balance of the next month", () => {
  const store = marchStore();
  assert.equal(buildStatement(store, OAK, "2026-04").opening, buildStatement(store, OAK, "2026-03").closing);
  assert.equal(buildStatement(store, OAK, "2026-02").opening, 0);
});

test("the statement text shows each entry with its day and its balance", () => {
  const text = renderStatement(buildStatement(marchStore(), OAK, "2026-03"));
  const rows = text.split("\n");
  assert.equal(rows.length, 7);
  assert.equal(rows[0], "Statement 2026-03  OAK-1");
  assert.match(rows[1], /^Opening balance\s+150\.00$/);
  assert.match(rows[3], /^2026-03-12  Payment\s+Bank transfer\s+-200\.00\s+70\.50$/);
  assert.match(rows[5], /^Closing balance\s+90\.50$/);
  assert.equal(rows[6], "Debits 140.50  Credits 200.00  Entries 3");
});

test("the statement command reads the ledger files of the data folder", () => {
  const files = {
    "books/accounts.json": JSON.stringify([OAK, { id: "ELM-2", name: "Elm Tools", offsetMinutes: 0, status: "closed" }]),
    "books/ledger-2026-03.jsonl": [
      { id: "L-1", account: "OAK-1", at: "2026-03-02T08:00:00.000Z", kind: "charge", amount: "1500.00", memo: "Invoice 2026-0101" },
      { id: "L-2", account: "OAK-1", at: "2026-03-05T10:30:00.000Z", kind: "payment", amount: "400.25", memo: "Bank transfer" }
    ].map((row) => JSON.stringify(row)).join("\n"),
    "books/notes.txt": "not a ledger file"
  };
  const io = {
    readFile: (path) => files[path],
    readdir: (dir) => Object.keys(files).filter((path) => path.startsWith(`${dir}/`)).map((path) => path.slice(dir.length + 1))
  };
  const text = main(["--month", "2026-03", "--data", "books"], io);
  assert.match(text, /^Statement 2026-03  OAK-1\n/);
  assert.match(text, /Closing balance\s+1,099\.75\n/);
  assert.doesNotMatch(text, /ELM-2/);
});
