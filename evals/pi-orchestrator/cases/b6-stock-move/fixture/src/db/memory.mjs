import { createFiles } from "../config/files.mjs";
import { loadConfig } from "../config/load.mjs";
import { createTable } from "./table.mjs";

export const SCHEMA = Object.freeze({
  levels: (row) => row.sku,
  stock: (row) => `${row.sku}/${row.warehouse}`,
  price_list: (row) => row.sku,
  prices: (row) => row.sku,
  meta: (row) => row.key
});

export function createDatabase({ config, files } = {}) {
  const tables = new Map();
  for (const [name, keyOf] of Object.entries(SCHEMA)) tables.set(name, createTable(name, keyOf));
  return {
    config,
    files,
    table(name) {
      const table = tables.get(name);
      if (!table) throw new Error(`unknown table: ${name}`);
      return table;
    }
  };
}

export function openDatabase(overrides = {}, files = createFiles()) {
  return createDatabase({ config: loadConfig(overrides), files });
}

function parseLines(text) {
  return text
    .split("\n")
    .filter((line) => line !== "")
    .map((line) => JSON.parse(line));
}

export function seedTable(db, name, path) {
  const table = db.table(name);
  const rows = parseLines(db.files.readText(path));
  for (const row of rows) table.put(row);
  return rows.length;
}

export function dumpTable(db, name) {
  return db
    .table(name)
    .scan()
    .map((row) => `${JSON.stringify(row)}\n`)
    .join("");
}
