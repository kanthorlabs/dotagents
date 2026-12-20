import { Amount, MoneyError } from "../lib/money.mjs";
import { contractFor } from "./contracts.mjs";
import { settleCents } from "./settlement.mjs";

const SKU_PATTERN = /^[A-Z0-9][A-Z0-9-]{1,31}$/;

export class InvoiceError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "InvoiceError";
    this.code = code;
  }
}

function parseUnitPrice(value, position) {
  try {
    return Amount.parse(value);
  } catch (error) {
    if (error instanceof MoneyError) {
      throw new InvoiceError("INVALID_LINE", `Line ${position}: invalid unit price`);
    }
    throw error;
  }
}

export function normalizeLines(lines) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new InvoiceError("EMPTY_INVOICE", "An invoice needs at least one line");
  }
  const seen = new Set();
  return lines.map((line, index) => {
    const position = index + 1;
    const sku = String(line?.sku ?? "").trim().toUpperCase();
    if (!SKU_PATTERN.test(sku)) throw new InvoiceError("INVALID_LINE", `Line ${position}: invalid SKU`);
    if (seen.has(sku)) throw new InvoiceError("DUPLICATE_SKU", `Line ${position}: duplicate SKU ${sku}`);
    seen.add(sku);
    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      throw new InvoiceError("INVALID_LINE", `Line ${position}: quantity must be a positive integer`);
    }
    return { sku, quantity: line.quantity, unit: parseUnitPrice(line.unitPrice, position) };
  });
}

export function termsFor(customerId) {
  const contract = contractFor(customerId);
  if (!contract) throw new InvoiceError("UNKNOWN_CUSTOMER", `Unknown customer ${customerId}`);
  return {
    discountPercent: Math.max(0, contract.discountPercent),
    taxPercent: contract.taxPercent,
    currency: contract.currency,
  };
}

export function buildInvoice({ number, customerId, issuedOn, lines }) {
  const terms = termsFor(customerId);
  const priced = normalizeLines(lines).map((line) => ({
    sku: line.sku,
    quantity: line.quantity,
    unitCents: line.unit.cents(),
    grossCents: line.unit.times(line.quantity).cents(),
  }));
  const grossCents = priced.reduce((sum, line) => sum + line.grossCents, 0);
  return {
    number,
    customerId,
    issuedOn,
    currency: terms.currency,
    terms: { discountPercent: terms.discountPercent, taxPercent: terms.taxPercent },
    lines: priced,
    grossCents,
    totalCents: settleCents(grossCents, terms),
  };
}
