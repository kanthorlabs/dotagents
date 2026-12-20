function toCentsTimesTen(value) {
  const text = value.toFixed(3);
  const [whole, fraction] = text.split(".");
  return BigInt(whole) * 1000n + BigInt(fraction);
}

export function lineTotal(unitPrice, quantity) {
  const millis = toCentsTimesTen(unitPrice) * BigInt(quantity);
  return Number((millis + 5n) / 10n);
}

export function orderTotal(lines) {
  let cents = 0;
  for (const line of lines) cents += lineTotal(line.unitPrice, line.quantity);
  return Math.round(cents) / 100;
}

export function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}
