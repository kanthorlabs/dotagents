import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { UnsupportedVersionError, parseStore, serializeOrder, serializeStore } from "./codec.mjs";
import { replaceFile } from "./migrate.mjs";

export class StoreError extends Error {
  constructor(message) {
    super(message);
    this.name = "StoreError";
  }
}

export function readParsed(path) {
  if (!existsSync(path)) return { version: null, orders: [] };
  let parsed;
  try {
    parsed = parseStore(readFileSync(path, "utf8"));
  } catch (error) {
    throw new StoreError(`${path}: ${error instanceof UnsupportedVersionError ? error.message : `invalid record: ${error.message}`}`);
  }
  const ids = new Set();
  for (const order of parsed.orders) {
    if (ids.has(order.id)) throw new StoreError(`${path}: duplicate order ${order.id}`);
    ids.add(order.id);
  }
  return parsed;
}

export function loadOrders(path) {
  return readParsed(path).orders;
}

export function findOrder(path, id) {
  return loadOrders(path).find((order) => order.id === id) ?? null;
}

export function appendOrder(path, order) {
  const text = serializeOrder(order);
  const { version, orders } = readParsed(path);
  if (orders.some((existing) => existing.id === order.id)) throw new StoreError(`duplicate order ${order.id}`);
  if (version === 2) appendFileSync(path, text);
  else replaceFile(path, serializeStore([...orders, order]));
}
