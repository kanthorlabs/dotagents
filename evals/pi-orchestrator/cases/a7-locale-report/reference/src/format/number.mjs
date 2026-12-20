function digits(value, decimals) {
  const fixed = Math.abs(value).toFixed(decimals);
  const [integer, fraction = ""] = fixed.split(".");
  const negative = value < 0 && /[1-9]/.test(fixed);
  return { negative, integer, fraction };
}

function groupDigits(integer, separator, size) {
  const groups = [];
  for (let end = integer.length; end > 0; end -= size) {
    groups.unshift(integer.slice(Math.max(0, end - size), end));
  }
  return groups.join(separator);
}


export function formatNumber(value, locale, { decimals = 0 } = {}) {
  if (!Number.isFinite(value)) throw new RangeError(`Cannot format ${value}`);
  const rules = locale.number;
  const { negative, integer, fraction } = digits(value, decimals);
  const grouped = groupDigits(integer, rules.group, rules.groupSize);
  const text = fraction === "" ? grouped : `${grouped}${rules.decimal}${fraction}`;
  return negative ? `${rules.minus}${text}` : text;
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
