import { formatAmount } from "../price.mjs";

const HEADER = ["sku", "region", "currency", "amount", "valid_from"];

function cells(price) {
  return [price.sku, price.region, price.currency, formatAmount(price.amountCents), price.validFrom];
}

function escapeField(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export const csvCodec = Object.freeze({
  name: "csv",
  mediaType: "text/csv",
  encode(prices) {
    return [HEADER, ...prices.map(cells)].map((row) => `${row.map(escapeField).join(",")}\n`).join("");
  }
});
