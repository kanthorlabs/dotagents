const SKU_PATTERN = /^[A-Z]{3}-\d{4}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const REGIONS = Object.freeze(["north", "south", "east", "west"]);

export class PriceError extends Error {
  constructor(message) {
    super(message);
    this.name = "PriceError";
  }
}

export function createPrice({ sku, region, amountCents, validFrom }) {
  if (typeof sku !== "string" || !SKU_PATTERN.test(sku)) throw new PriceError(`invalid sku: ${sku}`);
  if (!REGIONS.includes(region)) throw new PriceError(`invalid region: ${region}`);
  if (!Number.isInteger(amountCents) || amountCents < 0) throw new PriceError(`invalid amount: ${amountCents}`);
  if (typeof validFrom !== "string" || !DATE_PATTERN.test(validFrom)) throw new PriceError(`invalid validFrom: ${validFrom}`);
  return Object.freeze({ sku, region, amountCents, validFrom });
}

export function isSamePrice(a, b) {
  return a.sku === b.sku && a.region === b.region;
}

export function formatAmount(amountCents) {
  const whole = Math.floor(amountCents / 100);
  const cents = String(amountCents % 100).padStart(2, "0");
  return `${whole}.${cents}`;
}

export function parseAmount(text) {
  const match = /^(\d+)\.(\d{2})$/.exec(String(text));
  if (!match) throw new PriceError(`invalid amount text: ${text}`);
  return Number(match[1]) * 100 + Number(match[2]);
}

export function comparePrices(a, b) {
  if (a.sku !== b.sku) return a.sku < b.sku ? -1 : 1;
  if (a.region !== b.region) return a.region < b.region ? -1 : 1;
  return 0;
}

export function changedPrices(before, after) {
  return after.filter((next) => {
    const previous = before.find((candidate) => isSamePrice(candidate, next));
    return !previous || previous.amountCents !== next.amountCents || previous.validFrom !== next.validFrom;
  });
}
