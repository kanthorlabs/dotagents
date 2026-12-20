import { createEntry } from "../ledger/entries.mjs";
import { localDay } from "../lib/period.mjs";
import { quote } from "../pricing/rules/quote.mjs";
import { invoiceLines } from "./lines.mjs";

export function buildInvoice(order, { number, accountId, issuedAt, offsetMinutes = 0 }) {
  if (typeof number !== "string" || number === "") throw new TypeError("an invoice needs a number");
  if (!Number.isInteger(issuedAt)) throw new TypeError("an invoice needs an issue instant");
  const priced = quote(order);
  return {
    number,
    accountId,
    issuedAt,
    issuedOn: localDay(issuedAt, offsetMinutes),
    currency: priced.currency,
    rows: invoiceLines(order, priced),
    total: priced.total,
    rules: priced.rules
  };
}

export function invoiceEntry(invoice) {
  return createEntry({
    id: `INV-${invoice.number}`,
    accountId: invoice.accountId,
    at: invoice.issuedAt,
    kind: "charge",
    amount: invoice.total,
    memo: `Invoice ${invoice.number}`
  });
}
