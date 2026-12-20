import { OrderError, normalizeOrder } from "../order.mjs";

export const HEADER = Object.freeze({ format: "orders", version: 2 });
export const HEADER_LINE = JSON.stringify(HEADER);

export function parseHeader(text) {
  let record;
  try {
    record = JSON.parse(text);
  } catch {
    return null;
  }
  if (!record || typeof record !== "object" || record.format !== "orders") return null;
  return record;
}

export function decodeV2(text) {
  let record;
  try {
    record = JSON.parse(text);
  } catch {
    throw new OrderError("record is not valid JSON");
  }
  return normalizeOrder(record);
}

export function encodeV2(order) {
  const valid = normalizeOrder(order);
  return JSON.stringify({
    id: valid.id,
    customer: valid.customer,
    status: valid.status,
    placedAt: valid.placedAt,
    lines: valid.lines.map((line) => ({ sku: line.sku, quantity: line.quantity, priceCents: line.priceCents }))
  });
}
