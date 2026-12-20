export const STATUSES = Object.freeze(["pending", "paid", "cancelled"]);

const ID_PATTERN = /^O-\d{4,}$/;
const CUSTOMER_PATTERN = /^C-\d+$/;
const SKU_PATTERN = /^[A-Z]{2,5}-\d{2}$/;
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;

export class OrderError extends Error {
  constructor(message) {
    super(message);
    this.name = "OrderError";
  }
}

function normalizeLine(line, index) {
  if (!SKU_PATTERN.test(line?.sku ?? "")) throw new OrderError(`line ${index} has invalid sku`);
  if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new OrderError(`line ${index} has invalid quantity`);
  if (!Number.isInteger(line.priceCents) || line.priceCents < 0) throw new OrderError(`line ${index} has invalid priceCents`);
  return { sku: line.sku, quantity: line.quantity, priceCents: line.priceCents };
}

export function normalizeOrder(raw) {
  if (!raw || typeof raw !== "object") throw new OrderError("order must be an object");
  if (!ID_PATTERN.test(raw.id ?? "")) throw new OrderError(`invalid order id ${raw.id}`);
  if (!CUSTOMER_PATTERN.test(raw.customer ?? "")) throw new OrderError(`order ${raw.id} has invalid customer`);
  if (!STATUSES.includes(raw.status)) throw new OrderError(`order ${raw.id} has invalid status`);
  const placedAt = new Date(raw.placedAt);
  if (typeof raw.placedAt !== "string" || Number.isNaN(placedAt.getTime())) throw new OrderError(`order ${raw.id} has invalid placedAt`);
  if (!Array.isArray(raw.lines) || raw.lines.length === 0) throw new OrderError(`order ${raw.id} has no lines`);
  return {
    id: raw.id,
    customer: raw.customer,
    status: raw.status,
    placedAt: placedAt.toISOString(),
    lines: raw.lines.map(normalizeLine)
  };
}

export function parsePrice(text) {
  if (typeof text !== "string" || !PRICE_PATTERN.test(text)) throw new OrderError(`invalid price ${text}`);
  const [whole, fraction = ""] = text.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function formatPrice(cents) {
  return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

export function orderTotalCents(order) {
  return order.lines.reduce((sum, line) => sum + line.quantity * line.priceCents, 0);
}

export function formatCents(cents) {
  const sign = cents < 0 ? "-" : "";
  return `${sign}${formatPrice(Math.abs(cents))}`;
}
