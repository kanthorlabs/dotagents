const PERCENT_SCALE = 1000;

function scaledPercent(rate) {
  const scaled = Math.round(rate * PERCENT_SCALE);
  if (Math.abs(scaled - rate * PERCENT_SCALE) > 1e-6) throw new RangeError(`Percent too precise: ${rate}`);
  return BigInt(scaled);
}

function roundHalfUp(numerator, denominator) {
  const doubled = 2n * numerator + denominator;
  const divisor = 2n * denominator;
  const quotient = doubled / divisor;
  return doubled % divisor !== 0n && doubled < 0n ? quotient - 1n : quotient;
}

export function settleCents(grossCents, { discountPercent, taxPercent }) {
  const hundred = BigInt(100 * PERCENT_SCALE);
  const kept = hundred - scaledPercent(discountPercent);
  const taxed = hundred + scaledPercent(taxPercent);
  return Number(roundHalfUp(BigInt(grossCents) * kept * taxed, hundred * hundred));
}
