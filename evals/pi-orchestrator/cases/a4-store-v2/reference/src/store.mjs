import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { decodeV1 } from "./format/v1.mjs";
import { HEADER_LINE, decodeV2, encodeV2, parseHeader } from "./format/v2.mjs";

export class StoreError extends Error {
  constructor(message) {
    super(message);
    this.name = "StoreError";
  }
}

function readLines(path) {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8").split("\n").filter((line) => line.trim() !== "");
}

export function readStore(path) {
  const lines = readLines(path);
  const header = lines.length > 0 ? parseHeader(lines[0]) : null;
  if (header && header.version !== 2) throw new StoreError(`${path}: unsupported format version ${header.version}`);
  const version = header || lines.length === 0 ? 2 : 1;
  const decode = version === 2 ? decodeV2 : decodeV1;
  const offset = header ? 1 : 0;
  const orders = [];
  const seen = new Set();
  lines.slice(offset).forEach((text, index) => {
    let order;
    try {
      order = decode(text);
    } catch (error) {
      throw new StoreError(`${path}:${index + offset + 1}: ${error.message}`);
    }
    if (seen.has(order.id)) throw new StoreError(`${path}:${index + offset + 1}: duplicate order ${order.id}`);
    seen.add(order.id);
    orders.push(order);
  });
  return { version: header ? 2 : lines.length === 0 ? 0 : 1, orders };
}

function writeAll(path, orders) {
  const temporary = join(dirname(path), `.${basename(path)}.${process.pid}.tmp`);
  writeFileSync(temporary, [HEADER_LINE, ...orders.map(encodeV2)].map((line) => `${line}\n`).join(""));
  renameSync(temporary, path);
}

export function loadOrders(path) {
  return readStore(path).orders;
}

export function findOrder(path, id) {
  return loadOrders(path).find((order) => order.id === id) ?? null;
}

export function migrate(path) {
  if (!existsSync(path)) throw new StoreError(`${path}: no such store`);
  const { version, orders } = readStore(path);
  if (version === 2) return { migrated: false, records: orders.length };
  writeAll(path, orders);
  return { migrated: true, records: orders.length };
}

export function appendOrder(path, order) {
  const line = encodeV2(order);
  const { version, orders } = readStore(path);
  if (orders.some((existing) => existing.id === order.id)) throw new StoreError(`duplicate order ${order.id}`);
  if (version === 2) {
    writeFileSync(path, `${line}\n`, { flag: "a" });
    return;
  }
  writeAll(path, [...orders, JSON.parse(line)]);
}
