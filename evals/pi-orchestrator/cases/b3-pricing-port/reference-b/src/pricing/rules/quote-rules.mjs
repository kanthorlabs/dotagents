import { divRoundHalfUp, isZeroDecimal, roundToUnit } from "../../lib/money.mjs";
import { COUPONS } from "../coupons.mjs";
import { TAX_BASIS_POINTS } from "../tax.mjs";

const FREE_FROM = { USD: 10000, EUR: 9000, NOK: 100000, JPY: 1500000 };
const CARRIAGE = {
  standard: { base: 499, perKilogram: 350, heavyFrom: Infinity, heavyFee: 0 },
  express: { base: 1299, perKilogram: 850, heavyFrom: 20000, heavyFee: 1500 }
};
const TIERS = [
  { percent: 15, reached: (quantity) => quantity >= 200 },
  { percent: 10, reached: (quantity) => quantity >= 50 },
  { percent: 5, reached: (quantity) => quantity > 10 }
];

function nearestEven(thousandths) {
  const whole = Math.trunc(thousandths / 1000);
  const rest = thousandths - whole * 1000;
  if (rest === 500) return whole + (whole % 2);
  return rest > 500 ? whole + 1 : whole;
}

function take(code, amount) {
  const coupon = COUPONS[code];
  return coupon.kind === "fixed" ? coupon.amount : divRoundHalfUp(amount * coupon.percent, 100);
}

function couponSequence(codes, base) {
  if (codes.length === 2 && take(codes[1], base) > take(codes[0], base)) return [codes[1], codes[0]];
  return codes;
}

function payAfterCoupons(draft, base) {
  let rest = base;
  for (const code of couponSequence(draft.order.coupons ?? [], base)) {
    rest -= take(code, rest);
    draft.names.push(`coupon-${code}`);
  }
  return rest;
}

function taxOn(draft, amount) {
  return divRoundHalfUp(amount * TAX_BASIS_POINTS[draft.order.region], 10000);
}

const goods = {
  name: "goods",
  order: 100,
  apply(draft) {
    let number = 0;
    for (const { sku, quantity, unitPrice } of draft.order.lines) {
      number += 1;
      if (quantity === 0) continue;
      const tier = TIERS.find((candidate) => candidate.reached(quantity));
      const amount = tier ? divRoundHalfUp(quantity * unitPrice * (100 - tier.percent), 100) : quantity * unitPrice;
      if (tier) draft.names.push(`volume-${tier.percent}`);
      draft.lines.push({ number, sku, quantity, amount });
      draft.goods += amount;
    }
  }
};

const delivery = {
  name: "delivery",
  order: 200,
  when: (draft) => Object.hasOwn(CARRIAGE, draft.order.shipping.method),
  apply(draft) {
    if (draft.goods >= FREE_FROM[draft.order.currency]) {
      draft.names.push("free-shipping");
      return;
    }
    const { method, weightGrams } = draft.order.shipping;
    const carriage = CARRIAGE[method];
    draft.delivery = carriage.base + nearestEven(weightGrams * carriage.perKilogram);
    if (weightGrams > carriage.heavyFrom) {
      draft.delivery += carriage.heavyFee;
      draft.names.push("heavy-parcel");
    }
    draft.names.push(`shipping-${method}`);
  }
};

const norwaySettlement = {
  name: "settlement-norway",
  order: 300,
  when: (draft) => draft.order.region === "NO",
  apply(draft) {
    const net = payAfterCoupons(draft, draft.goods);
    draft.discount = draft.goods - net;
    draft.tax = taxOn(draft, net + draft.delivery);
    draft.names.push("tax-NO");
    draft.payable = net + draft.delivery + draft.tax;
  }
};

const defaultSettlement = {
  name: "settlement-default",
  order: 300,
  when: (draft) => draft.order.region !== "NO",
  apply(draft) {
    if (TAX_BASIS_POINTS[draft.order.region] > 0) {
      draft.tax = taxOn(draft, draft.goods + draft.delivery);
      draft.names.push(`tax-${draft.order.region}`);
    }
    const gross = draft.goods + draft.delivery + draft.tax;
    draft.payable = payAfterCoupons(draft, gross);
    draft.discount = gross - draft.payable;
  }
};

const wholeUnits = {
  name: "whole-units",
  order: 400,
  when: (draft) => isZeroDecimal(draft.order.currency),
  apply(draft) {
    draft.payable = roundToUnit(draft.payable);
  }
};

const floor = {
  name: "floor",
  order: 500,
  when: (draft) => draft.payable < 0,
  apply(draft) {
    draft.payable = 0;
    draft.names.push("floor-zero");
  }
};

export const QUOTE_RULES = [goods, delivery, norwaySettlement, defaultSettlement, wholeUnits, floor];
