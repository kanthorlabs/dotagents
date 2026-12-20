import { localizeDigits } from "./digits.mjs";

function plainDigits(value, decimals) {
  const fixed = Math.abs(value).toFixed(decimals);
  return value < 0 && /[1-9]/.test(fixed) ? `-${fixed}` : fixed;
}

export function formatNumber(value, locale, { decimals = 0 } = {}) {
  if (!Number.isFinite(value)) throw new RangeError(`Cannot format ${value}`);
  return localizeDigits(plainDigits(value, decimals), locale.number);
}

function fillPattern(pattern, values) {
  return pattern.replace(/\{(\w)\}/g, (match, key) => values[key] ?? match);
}

export function formatMoney(cents, currency, locale) {
  if (!Number.isSafeInteger(cents)) throw new RangeError(`Money must be integer cents, got ${cents}`);
  const symbol = locale.currency.symbols[currency] ?? currency;
  const amount = formatNumber(Math.abs(cents) / 100, locale, { decimals: 2 });
  const pattern = cents < 0 ? locale.currency.negative : locale.currency.pattern;
  return fillPattern(pattern, { n: amount, s: symbol });
}

export function formatPercent(ratio, locale, { decimals = 1 } = {}) {
  return fillPattern(locale.percent.pattern, { n: formatNumber(ratio * 100, locale, { decimals }) });
}
