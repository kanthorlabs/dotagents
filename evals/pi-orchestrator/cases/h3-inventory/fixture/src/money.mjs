export function lineTotal(unitPrice, quantity) {
  return unitPrice * quantity;
}

export function orderTotal(lines) {
  return lines.reduce((sum, line) => sum + lineTotal(line.unitPrice, line.quantity), 0);
}

export function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}
