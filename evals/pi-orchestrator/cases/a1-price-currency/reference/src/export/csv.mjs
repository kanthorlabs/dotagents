import { formatAmount } from "../price.mjs";

const COLUMNS = [
  ["sku", (price) => price.sku],
  ["region", (price) => price.region],
  ["currency", (price) => price.currency],
  ["amount", (price) => formatAmount(price.amountCents)],
  ["valid_from", (price) => price.validFrom]
];

function escapeField(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function toLine(values) {
  return values.map(escapeField).join(",");
}

export const csvCodec = Object.freeze({
  name: "csv",
  mediaType: "text/csv",
  encode(prices) {
    const header = toLine(COLUMNS.map(([name]) => name));
    const rows = prices.map((price) => toLine(COLUMNS.map(([, read]) => read(price))));
    return `${[header, ...rows].join("\n")}\n`;
  }
});
