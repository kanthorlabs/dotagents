import { OrderError, formatPrice, normalizeOrder, parsePrice } from "../order.mjs";

export function decodeV1(text) {
  let record;
  try {
    record = JSON.parse(text);
  } catch {
    throw new OrderError("record is not valid JSON");
  }
  if (!Number.isInteger(record.ts)) throw new OrderError(`order ${record.id} has invalid ts`);
  if (!Array.isArray(record.items)) throw new OrderError(`order ${record.id} has no items`);
  return normalizeOrder({
    id: record.id,
    customer: record.customer,
    status: record.status ?? "pending",
    placedAt: new Date(record.ts * 1000).toISOString(),
    lines: record.items.map((item) => ({ sku: item.sku, quantity: item.qty, priceCents: parsePrice(item.price) }))
  });
}

export function encodeV1(order) {
  const valid = normalizeOrder(order);
  return JSON.stringify({
    id: valid.id,
    customer: valid.customer,
    items: valid.lines.map((line) => ({ sku: line.sku, qty: line.quantity, price: formatPrice(line.priceCents) })),
    status: valid.status,
    ts: Math.floor(Date.parse(valid.placedAt) / 1000)
  });
}
