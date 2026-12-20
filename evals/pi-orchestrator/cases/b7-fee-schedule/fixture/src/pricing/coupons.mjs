export const COUPONS = Object.freeze({
  WELCOME5: { kind: "percent", percent: 5 },
  SAVE10: { kind: "percent", percent: 10 },
  BULK20: { kind: "percent", percent: 20 },
  FLAT500: { kind: "fixed", amount: 500 },
  LOYAL1500: { kind: "fixed", amount: 1500 },
  FLAT2000: { kind: "fixed", amount: 2000 }
});

export function isCoupon(code) {
  return Object.hasOwn(COUPONS, code);
}

export function describeCoupon(code) {
  const coupon = COUPONS[code];
  if (!coupon) throw new RangeError(`unknown coupon ${code}`);
  return coupon.kind === "percent" ? `${coupon.percent}% off` : `${coupon.amount} off`;
}
