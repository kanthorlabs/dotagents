const ZERO_DECIMAL_CURRENCIES = new Set(["JPY"]);

export function divRoundHalfUp(numerator, denominator) {
  return Math.floor((2 * numerator + denominator) / (2 * denominator));
}

export function isZeroDecimal(currency) {
  return ZERO_DECIMAL_CURRENCIES.has(currency);
}

export function roundToUnit(amount) {
  return divRoundHalfUp(amount, 100) * 100;
}

export function basisPoints(amount, points) {
  return divRoundHalfUp(amount * points, 10000);
}

export function sum(values) {
  let total = 0;
  for (const value of values) total += value;
  return total;
}

export function formatCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const absolute = Math.abs(cents);
  const units = String(Math.floor(absolute / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}${units}.${String(absolute % 100).padStart(2, "0")}`;
}
