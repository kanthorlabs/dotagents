import { createEntry } from "./entries.mjs";
import { createStore } from "./store.mjs";

const AMOUNT = /^\d+(\.\d{1,4})?$/;
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

export function parseAmount(text) {
  if (typeof text !== "string" || !AMOUNT.test(text)) throw new TypeError(`invalid amount ${text}`);
  return Math.round(Number(text) * 100);
}

export function parseInstant(text) {
  if (typeof text !== "string" || !INSTANT.test(text)) throw new TypeError(`invalid instant ${text}`);
  return Date.parse(text);
}

export function importLedger(text) {
  const entries = [];
  for (const line of text.split("\n")) {
    if (line.trim() === "") continue;
    const row = JSON.parse(line);
    entries.push(createEntry({
      id: row.id,
      accountId: row.account,
      at: parseInstant(row.at),
      kind: row.kind,
      amount: parseAmount(row.amount),
      memo: row.memo
    }));
  }
  return entries;
}

export function loadLedger(io, paths) {
  const store = createStore();
  for (const path of paths) store.addAll(importLedger(io.readFile(path)));
  return store;
}
