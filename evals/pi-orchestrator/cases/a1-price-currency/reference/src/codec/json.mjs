import { createPrice, DEFAULT_CURRENCY, formatAmount, parseAmount, PriceError } from "../price.mjs";

const FORMAT_VERSION = 1;

function toRecord(price) {
  return {
    sku: price.sku,
    region: price.region,
    currency: price.currency,
    amount: formatAmount(price.amountCents),
    validFrom: price.validFrom
  };
}

function fromRecord(record, index) {
  if (record === null || typeof record !== "object") throw new PriceError(`record ${index} is not an object`);
  for (const field of ["sku", "region", "amount", "validFrom"]) {
    if (!(field in record)) throw new PriceError(`record ${index} has no ${field}`);
  }
  return createPrice({
    sku: record.sku,
    region: record.region,
    currency: record.currency ?? DEFAULT_CURRENCY,
    amountCents: parseAmount(record.amount),
    validFrom: record.validFrom
  });
}

export const jsonCodec = Object.freeze({
  name: "json",
  mediaType: "application/json",
  encode(prices) {
    return `${JSON.stringify({ version: FORMAT_VERSION, prices: prices.map(toRecord) }, null, 2)}\n`;
  },
  decode(text) {
    const document = JSON.parse(text);
    if (document.version !== FORMAT_VERSION) throw new PriceError(`unsupported version: ${document.version}`);
    if (!Array.isArray(document.prices)) throw new PriceError("prices must be an array");
    return document.prices.map(fromRecord);
  }
});
