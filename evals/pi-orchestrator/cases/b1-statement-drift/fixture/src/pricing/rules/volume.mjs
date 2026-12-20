import { divRoundHalfUp } from "../../lib/money.mjs";

export const VOLUME_TIERS = Object.freeze([
  { from: 200, percent: 15 },
  { from: 50, percent: 10 },
  { from: 10, percent: 5 }
]);

export function volumePercent(quantity) {
  return VOLUME_TIERS.find((tier) => quantity >= tier.from)?.percent ?? 0;
}

export const volumeRule = {
  name: "volume",
  order: 10,
  apply(state) {
    let discounted = false;
    for (const line of state.order.lines) {
      const percent = volumePercent(line.quantity);
      state.subtotal += divRoundHalfUp(line.quantity * line.unitPrice * (100 - percent), 100);
      if (percent > 0) discounted = true;
    }
    if (discounted) state.applied.push("volume");
  }
};
