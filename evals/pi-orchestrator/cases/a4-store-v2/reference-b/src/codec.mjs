import { decodeV1 } from "./format/v1.mjs";
import { normalizeOrder } from "./order.mjs";

const HEADER_TEXT = '{"format":"orders","version":2}';

export class UnsupportedVersionError extends Error {}

function headerOf(line) {
  try {
    const value = JSON.parse(line);
    return value && value.format === "orders" ? value : null;
  } catch {
    return null;
  }
}

export function parseStore(text) {
  const lines = text.split("\n").filter((line) => line.trim() !== "");
  if (lines.length === 0) return { version: null, orders: [] };
  const header = headerOf(lines[0]);
  if (header === null) return { version: 1, orders: lines.map((line) => decodeV1(line)) };
  if (header.version !== 2) throw new UnsupportedVersionError(`unsupported version ${header.version}`);
  return { version: 2, orders: lines.slice(1).map((line) => normalizeOrder(JSON.parse(line))) };
}

export function serializeOrder(order) {
  const { id, customer, status, placedAt, lines } = normalizeOrder(order);
  return `${JSON.stringify({ id, customer, status, placedAt, lines: lines.map(({ sku, quantity, priceCents }) => ({ sku, quantity, priceCents })) })}\n`;
}

export function serializeStore(orders) {
  return `${HEADER_TEXT}\n${orders.map(serializeOrder).join("")}`;
}
