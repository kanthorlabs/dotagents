import { isCoupon } from "./coupons.mjs";
import { isRegion } from "./tax.mjs";

const CURRENCIES = ["USD", "EUR", "NOK", "JPY"];
const METHODS = ["pickup", "standard", "express"];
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
