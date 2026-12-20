import { existsSync, renameSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { serializeStore } from "./codec.mjs";
import { StoreError, readParsed } from "./store.mjs";

export function replaceFile(path, content) {
  const temporary = `${path}.${randomBytes(4).toString("hex")}.partial`;
  writeFileSync(temporary, content);
  renameSync(temporary, path);
}

export function migrate(path) {
  if (!existsSync(path)) throw new StoreError(`missing store ${path}`);
  const { version, orders } = readParsed(path);
  if (version === 2) return { migrated: false, records: orders.length };
  replaceFile(path, serializeStore(orders));
  return { migrated: true, records: orders.length };
}
