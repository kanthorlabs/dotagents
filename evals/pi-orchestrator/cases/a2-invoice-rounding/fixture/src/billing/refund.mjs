import { Amount } from "../lib/money.mjs";

export class RefundError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "RefundError";
    this.code = code;
  }
}

function findLine(invoice, sku) {
  const line = invoice.lines.find((candidate) => candidate.sku === sku);
  if (!line) throw new RefundError("UNKNOWN_SKU", `Invoice ${invoice.number} has no line ${sku}`);
  return line;
}

function normalizeReturns(invoice, returns, alreadyReturned) {
  if (!Array.isArray(returns) || returns.length === 0) {
    throw new RefundError("EMPTY_REFUND", "A refund needs at least one returned line");
  }
  const requested = new Map();
  for (const item of returns) {
    const sku = String(item?.sku ?? "").trim().toUpperCase();
    if (!Number.isInteger(item?.quantity) || item.quantity < 1) {
      throw new RefundError("INVALID_QUANTITY", `Invalid quantity for ${sku}`);
    }
    requested.set(sku, (requested.get(sku) ?? 0) + item.quantity);
  }
  return [...requested].map(([sku, quantity]) => {
    const line = findLine(invoice, sku);
    const remaining = line.quantity - (alreadyReturned.get(sku) ?? 0);
    if (quantity > remaining) {
      throw new RefundError("OVER_RETURN", `Only ${remaining} of ${sku} can be returned`);
    }
    return { sku, quantity, unitCents: line.unitCents };
  });
}

export function buildRefund(invoice, returns, alreadyReturned = new Map()) {
  const lines = normalizeReturns(invoice, returns, alreadyReturned);
  const { discountPercent, taxPercent } = invoice.terms;
  const credited = Amount.sum(
    lines.map((line) => Amount.ofCents(line.unitCents).times(line.quantity).lessPercent(discountPercent)),
  );
  const amount = credited.plusPercent(taxPercent);
  return {
    invoiceNumber: invoice.number,
    customerId: invoice.customerId,
    currency: invoice.currency,
    lines,
    amountCents: amount.cents(),
  };
}
