import { createPrice, formatAmount, parseAmount, PriceError } from "../price.mjs";

const FORMAT_VERSION = 1;

const FIELDS = [
  { name: "sku", required: true, write: (price) => price.sku, read: (value) => ({ sku: value }) },
  { name: "region", required: true, write: (price) => price.region, read: (value) => ({ region: value }) },
  { name: "currency", required: false, write: (price) => price.currency, read: (value) => ({ currency: value }) },
  { name: "amount", required: true, write: (price) => formatAmount(price.amountCents), read: (value) => ({ amountCents: parseAmount(value) }) },
  { name: "validFrom", required: true, write: (price) => price.validFrom, read: (value) => ({ validFrom: value }) }
];

function toRecord(price) {
  return Object.fromEntries(FIELDS.map((field) => [field.name, field.write(price)]));
}

function fromRecord(record, index) {
  if (record === null || typeof record !== "object") throw new PriceError(`record ${index} is not an object`);
  let input = {};
  for (const field of FIELDS) {
    if (!(field.name in record)) {
      if (field.required) throw new PriceError(`record ${index} has no ${field.name}`);
      continue;
    }
    input = { ...input, ...field.read(record[field.name]) };
  }
  return createPrice(input);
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
