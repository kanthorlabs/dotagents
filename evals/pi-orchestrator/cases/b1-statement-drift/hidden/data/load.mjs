import { readFileSync } from "node:fs";
import { createEntry, createStore, importLedger } from "../../src/index.mjs";

function read(name) {
  return readFileSync(new URL(`../../data/${name}`, import.meta.url), "utf8");
}

export const expected = JSON.parse(readFileSync(new URL("./expected.json", import.meta.url), "utf8"));

export function fixtureAccounts() {
  return JSON.parse(read("accounts.json"));
}

export function fixtureAccount(id) {
  return fixtureAccounts().find((account) => account.id === id);
}

export function fixtureStore() {
  const store = createStore();
  store.addAll(importLedger(read("ledger-2026-04.jsonl")));
  store.addAll(importLedger(read("ledger-2026-05.jsonl")));
  return store;
}

export function storeOf(accountId, rows) {
  const store = createStore();
  rows.forEach(([id, at, kind, amount], index) => {
    store.add(createEntry({ id, accountId, at, kind, amount, memo: `row ${index + 1}` }));
  });
  return store;
}
