import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { decodeV1, encodeV1 } from "./format/v1.mjs";

export class StoreError extends Error {
  constructor(message) {
    super(message);
    this.name = "StoreError";
  }
}

function readRecords(path) {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8").split("\n").filter((line) => line.trim() !== "");
}

export function loadOrders(path) {
  const orders = [];
  const seen = new Set();
  readRecords(path).forEach((text, index) => {
    let order;
    try {
      order = decodeV1(text);
    } catch (error) {
      throw new StoreError(`${path}:${index + 1}: ${error.message}`);
    }
    if (seen.has(order.id)) throw new StoreError(`${path}:${index + 1}: duplicate order ${order.id}`);
    seen.add(order.id);
    orders.push(order);
  });
  return orders;
}

export function findOrder(path, id) {
  return loadOrders(path).find((order) => order.id === id) ?? null;
}

export function appendOrder(path, order) {
  const line = encodeV1(order);
  if (findOrder(path, order.id)) throw new StoreError(`duplicate order ${order.id}`);
  appendFileSync(path, `${line}\n`);
}
