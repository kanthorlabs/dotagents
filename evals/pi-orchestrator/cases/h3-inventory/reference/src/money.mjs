function toMillis(value) {
  const [whole, fraction = ""] = String(value).split(".");
  return Number(whole) * 1000 + Number(fraction.padEnd(3, "0").slice(0, 3));
}

export function lineTotal(unitPrice, quantity) {
  return Math.floor((toMillis(unitPrice) * quantity + 5) / 10);
}

export function orderTotal(lines) {
  const cents = lines.reduce((sum, line) => sum + lineTotal(line.unitPrice, line.quantity), 0);
  return cents / 100;
}

export function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}
