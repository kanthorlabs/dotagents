import { readFileSync } from "node:fs";

const DEFAULT_FILE = new URL("../../data/stores.txt", import.meta.url);
const CODE_PATTERN = /^[A-Z]{3}-\d{1,3}$/;
const CURRENCY_PATTERN = /^[A-Z]{3}$/;
const MAX_OFFSET_MINUTES = 14 * 60;

export class StoreFileError extends Error {
  constructor(line, message) {
    super(`Line ${line}: ${message}`);
    this.name = "StoreFileError";
    this.line = line;
  }
}

function parseRow(row, line) {
  const fields = row.split("|").map((field) => field.trim());
  if (fields.length !== 4) throw new StoreFileError(line, "expected 4 fields");
  const [code, name, currency, offsetField] = fields;
  if (!CODE_PATTERN.test(code)) throw new StoreFileError(line, `invalid store code ${code}`);
  if (name === "") throw new StoreFileError(line, "missing store name");
  if (!CURRENCY_PATTERN.test(currency)) throw new StoreFileError(line, `invalid currency ${currency}`);
  if (!/^-?\d{1,3}$/.test(offsetField)) throw new StoreFileError(line, `invalid offset ${offsetField}`);
  const westMinutes = Number(offsetField);
  if (Math.abs(westMinutes) > MAX_OFFSET_MINUTES) throw new StoreFileError(line, `offset out of range ${offsetField}`);
  const offsetMinutes = westMinutes === 0 ? 0 : -westMinutes;
  return Object.freeze({ code, name, currency, offsetMinutes });
}

export function parseStores(text) {
  const stores = new Map();
  for (const [index, raw] of text.split("\n").entries()) {
    const row = raw.trim();
    if (row === "" || row.startsWith("#")) continue;
    const store = parseRow(row, index + 1);
    if (stores.has(store.code)) throw new StoreFileError(index + 1, `duplicate store ${store.code}`);
    stores.set(store.code, store);
  }
  return stores;
}

export function loadStores(file = DEFAULT_FILE) {
  return parseStores(readFileSync(file, "utf8"));
}

export function requireStore(stores, code) {
  const store = stores.get(code);
  if (!store) throw new RangeError(`Unknown store ${code}`);
  return store;
}
