import { divRoundHalfUp, isZeroDecimal, roundToUnit } from "../../lib/money.mjs";
import { COUPONS } from "../coupons.mjs";
import { validateOrder } from "../order.mjs";
import { TAX_BASIS_POINTS } from "../tax.mjs";
import { register, run } from "./engine.mjs";

const FREE_SHIPPING_FROM = { USD: 10000, EUR: 9000, NOK: 100000, JPY: 1500000 };
const HEAVY_PARCEL_GRAMS = 20000;

function divRoundHalfEven(numerator, denominator) {
  const quotient = Math.floor(numerator / denominator);
  const twiceRest = 2 * (numerator - quotient * denominator);
  if (twiceRest > denominator) return quotient + 1;
  if (twiceRest < denominator) return quotient;
  return quotient % 2 === 0 ? quotient : quotient + 1;
}

function quoteVolumePercent(quantity) {
  if (quantity >= 200) return 15;
  if (quantity >= 50) return 10;
  if (quantity > 10) return 5;
  return 0;
}

function couponSize(code, base) {
  const coupon = COUPONS[code];
  return coupon.kind === "percent" ? divRoundHalfUp(base * coupon.percent, 100) : coupon.amount;
}

function redeemCoupons(state, base) {
  const queue = state.coupons
    .map((code) => ({ code, size: couponSize(code, base) }))
    .sort((left, right) => right.size - left.size);
  let rest = base;
  for (const { code } of queue) {
    rest -= couponSize(code, rest);
    state.applied.push(`coupon-${code}`);
  }
  state.discount = base - rest;
}

const linesRule = {
  name: "quote-lines",
  order: 10,
  apply(state) {
    state.order.lines.forEach((line, index) => {
      if (line.quantity === 0) return;
      const percent = quoteVolumePercent(line.quantity);
      let amount = line.quantity * line.unitPrice;
      if (percent > 0) {
        amount = divRoundHalfUp(amount * (100 - percent), 100);
        state.applied.push(`volume-${percent}`);
      }
      state.lines.push({ number: index + 1, sku: line.sku, quantity: line.quantity, amount });
      state.subtotal += amount;
    });
  }
};

const shippingRule = {
  name: "quote-shipping",
  order: 20,
  when: (state) => state.order.shipping.method !== "pickup",
  apply(state) {
    const { method, weightGrams } = state.order.shipping;
    if (state.subtotal >= FREE_SHIPPING_FROM[state.order.currency]) {
      state.applied.push("free-shipping");
      return;
    }
    if (method === "standard") {
      state.shipping = 499 + divRoundHalfEven(weightGrams * 350, 1000);
    } else {
      state.shipping = 1299 + divRoundHalfEven(weightGrams * 850, 1000);
      if (weightGrams > HEAVY_PARCEL_GRAMS) {
        state.shipping += 1500;
        state.applied.push("heavy-parcel");
      }
    }
    state.applied.push(`shipping-${method}`);
  }
};

const couponsBeforeTaxRule = {
  name: "quote-coupons-before-tax",
  order: 30,
  when: (state) => state.order.region === "NO",
  apply(state) {
    redeemCoupons(state, state.subtotal);
  }
};

const taxRule = {
  name: "quote-tax",
  order: 40,
  when: (state) => TAX_BASIS_POINTS[state.order.region] > 0,
  apply(state) {
    const taxable = state.subtotal - state.discount + state.shipping;
    state.tax = divRoundHalfUp(taxable * TAX_BASIS_POINTS[state.order.region], 10000);
    state.applied.push(`tax-${state.order.region}`);
  }
};

const couponsAfterTaxRule = {
  name: "quote-coupons-after-tax",
  order: 50,
  when: (state) => state.order.region !== "NO",
  apply(state) {
    redeemCoupons(state, state.subtotal + state.shipping + state.tax);
  }
};

const totalRule = {
  name: "quote-total",
  order: 60,
  apply(state) {
    state.total = state.subtotal + state.shipping + state.tax - state.discount;
    if (isZeroDecimal(state.order.currency)) state.total = roundToUnit(state.total);
    if (state.total < 0) {
      state.total = 0;
      state.applied.push("floor-zero");
    }
  }
};

for (const rule of [linesRule, shippingRule, couponsBeforeTaxRule, taxRule, couponsAfterTaxRule, totalRule]) {
  register("quote", rule);
}

export function quote(order) {
  validateOrder(order);
  const state = run("quote", {
    order,
    coupons: order.coupons ?? [],
    lines: [],
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0,
    applied: []
  });
  return {
    currency: order.currency,
    lines: state.lines,
    subtotal: state.subtotal,
    shipping: state.shipping,
    tax: state.tax,
    discount: state.discount,
    total: state.total,
    rules: state.applied
  };
}
