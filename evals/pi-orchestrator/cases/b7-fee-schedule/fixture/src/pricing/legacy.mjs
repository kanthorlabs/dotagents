import { COUPONS, isCoupon } from "./coupons.mjs";
import { TAX_BASIS_POINTS, isRegion } from "./tax.mjs";

const CURRENCIES = ["USD", "EUR", "NOK", "JPY"];
const METHODS = ["pickup", "standard", "express"];
const FREE_SHIPPING_FROM = { USD: 10000, EUR: 9000, NOK: 100000, JPY: 1500000 };
const MAX_LINES = 20;
const MAX_QUANTITY = 500;
const MAX_UNIT_PRICE = 1000000;
const MAX_WEIGHT_GRAMS = 50000;

function isCount(value, maximum) {
  return Number.isInteger(value) && value >= 0 && value <= maximum;
}

export function validateOrder(order) {
  if (order === null || typeof order !== "object") {
    throw new TypeError("an order must be an object");
  }
  if (!isRegion(order.region)) {
    throw new RangeError(`unknown region ${order.region}`);
  }
  if (!CURRENCIES.includes(order.currency)) {
    throw new RangeError(`unknown currency ${order.currency}`);
  }
  if (!Array.isArray(order.lines) || order.lines.length === 0) {
    throw new TypeError("an order needs at least 1 line");
  }
  if (order.lines.length > MAX_LINES) {
    throw new RangeError(`an order has at most ${MAX_LINES} lines`);
  }
  for (const line of order.lines) {
    if (line === null || typeof line !== "object") {
      throw new TypeError("a line must be an object");
    }
    if (typeof line.sku !== "string" || line.sku === "") {
      throw new TypeError("a line needs a sku");
    }
    if (!isCount(line.quantity, MAX_QUANTITY)) {
      throw new RangeError(`line ${line.sku} has an invalid quantity`);
    }
    if (!isCount(line.unitPrice, MAX_UNIT_PRICE)) {
      throw new RangeError(`line ${line.sku} has an invalid unit price`);
    }
  }
  const coupons = order.coupons ?? [];
  if (!Array.isArray(coupons) || coupons.length > 2) {
    throw new RangeError("an order has at most 2 coupons");
  }
  for (const code of coupons) {
    if (!isCoupon(code)) {
      throw new RangeError(`unknown coupon ${code}`);
    }
  }
  if (coupons.length === 2 && coupons[0] === coupons[1]) {
    throw new RangeError("an order cannot use a coupon twice");
  }
  if (order.shipping === null || typeof order.shipping !== "object") {
    throw new TypeError("an order needs shipping data");
  }
  if (!METHODS.includes(order.shipping.method)) {
    throw new RangeError(`unknown shipping method ${order.shipping.method}`);
  }
  if (!isCount(order.shipping.weightGrams, MAX_WEIGHT_GRAMS)) {
    throw new RangeError("the shipping weight is invalid");
  }
  return order;
}

function couponQueue(codes, base) {
  const queue = [];
  for (const code of codes) {
    const coupon = COUPONS[code];
    let size;
    if (coupon.kind === "percent") {
      size = Math.floor((base * coupon.percent + 50) / 100);
    } else {
      size = coupon.amount;
    }
    let index = queue.length;
    while (index > 0 && queue[index - 1].size < size) {
      index -= 1;
    }
    queue.splice(index, 0, { code, size });
  }
  return queue;
}

export function quote(order) {
  validateOrder(order);
  const rules = [];
  const lines = [];
  const coupons = order.coupons ?? [];
  let subtotal = 0;
  let number = 0;
  for (const line of order.lines) {
    number += 1;
    if (line.quantity === 0) {
      continue;
    }
    let percent = 0;
    if (line.quantity > 10) {
      percent = 5;
    }
    if (line.quantity >= 50) {
      percent = 10;
    }
    if (line.quantity >= 200) {
      percent = 15;
    }
    let amount = line.quantity * line.unitPrice;
    if (percent > 0) {
      amount = Math.floor((amount * (100 - percent) + 50) / 100);
      rules.push(`volume-${percent}`);
    }
    lines.push({ number, sku: line.sku, quantity: line.quantity, amount });
    subtotal += amount;
  }

  let shipping = 0;
  const method = order.shipping.method;
  const weight = order.shipping.weightGrams;
  if (method !== "pickup") {
    if (subtotal >= FREE_SHIPPING_FROM[order.currency]) {
      rules.push("free-shipping");
    } else if (method === "standard") {
      const thousandths = weight * 350;
      const rest = thousandths % 1000;
      shipping = Math.floor(thousandths / 1000);
      if (rest > 500) {
        shipping += 1;
      }
      if (rest === 500 && shipping % 2 === 1) {
        shipping += 1;
      }
      shipping += 499;
      rules.push("shipping-standard");
    } else {
      const thousandths = weight * 850;
      const rest = thousandths % 1000;
      shipping = Math.floor(thousandths / 1000);
      if (rest > 500) {
        shipping += 1;
      }
      if (rest === 500 && shipping % 2 === 1) {
        shipping += 1;
      }
      shipping += 1299;
      if (weight > 20000) {
        shipping += 1500;
        rules.push("heavy-parcel");
      }
      rules.push("shipping-express");
    }
  }

  const rate = TAX_BASIS_POINTS[order.region];
  let tax = 0;
  let discount = 0;
  let total = 0;
  if (order.region === "NO") {
    let net = subtotal;
    for (const entry of couponQueue(coupons, subtotal)) {
      const coupon = COUPONS[entry.code];
      if (coupon.kind === "percent") {
        net -= Math.floor((net * coupon.percent + 50) / 100);
      } else {
        net -= coupon.amount;
      }
      rules.push(`coupon-${entry.code}`);
    }
    discount = subtotal - net;
    tax = Math.floor(((net + shipping) * rate + 5000) / 10000);
    rules.push("tax-NO");
    total = net + shipping + tax;
  } else {
    if (rate > 0) {
      tax = Math.floor(((subtotal + shipping) * rate + 5000) / 10000);
      rules.push(`tax-${order.region}`);
    }
    const gross = subtotal + shipping + tax;
    let rest = gross;
    for (const entry of couponQueue(coupons, gross)) {
      const coupon = COUPONS[entry.code];
      if (coupon.kind === "percent") {
        rest -= Math.floor((rest * coupon.percent + 50) / 100);
      } else {
        rest -= coupon.amount;
      }
      rules.push(`coupon-${entry.code}`);
    }
    discount = gross - rest;
    total = rest;
  }

  if (order.currency === "JPY") {
    total = Math.floor((total + 50) / 100) * 100;
  }
  if (total < 0) {
    total = 0;
    rules.push("floor-zero");
  }
  return { currency: order.currency, lines, subtotal, shipping, tax, discount, total, rules };
}
