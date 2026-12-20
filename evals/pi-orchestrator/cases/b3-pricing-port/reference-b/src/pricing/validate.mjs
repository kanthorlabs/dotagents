import { isCoupon } from "./coupons.mjs";
import { isRegion } from "./tax.mjs";

const CURRENCIES = new Set(["USD", "EUR", "NOK", "JPY"]);
const METHODS = new Set(["pickup", "standard", "express"]);
const LIMITS = { lines: 20, quantity: 500, unitPrice: 1000000, weightGrams: 50000, coupons: 2 };

function isRecord(value) {
  return value !== null && typeof value === "object";
}

function inRange(value, maximum) {
  return Number.isInteger(value) && value >= 0 && value <= maximum;
}

function fail(Kind, text) {
  throw new Kind(text);
}

function checkLine(line) {
  if (!isRecord(line)) fail(TypeError, "a line must be an object");
  if (typeof line.sku !== "string" || line.sku === "") fail(TypeError, "a line needs a sku");
  if (!inRange(line.quantity, LIMITS.quantity)) fail(RangeError, `line ${line.sku} has an invalid quantity`);
  if (!inRange(line.unitPrice, LIMITS.unitPrice)) fail(RangeError, `line ${line.sku} has an invalid unit price`);
}

function checkCoupons(coupons) {
  if (!Array.isArray(coupons) || coupons.length > LIMITS.coupons) fail(RangeError, "an order has at most 2 coupons");
  const unknown = coupons.find((code) => !isCoupon(code));
  if (unknown !== undefined) fail(RangeError, `unknown coupon ${unknown}`);
  if (new Set(coupons).size !== coupons.length) fail(RangeError, "an order cannot use a coupon twice");
}

function checkShipping(shipping) {
  if (!isRecord(shipping)) fail(TypeError, "an order needs shipping data");
  if (!METHODS.has(shipping.method)) fail(RangeError, `unknown shipping method ${shipping.method}`);
  if (!inRange(shipping.weightGrams, LIMITS.weightGrams)) fail(RangeError, "the shipping weight is invalid");
}

export function validateOrder(order) {
  if (!isRecord(order)) fail(TypeError, "an order must be an object");
  if (!isRegion(order.region)) fail(RangeError, `unknown region ${order.region}`);
  if (!CURRENCIES.has(order.currency)) fail(RangeError, `unknown currency ${order.currency}`);
  if (!Array.isArray(order.lines) || order.lines.length === 0) fail(TypeError, "an order needs at least 1 line");
  if (order.lines.length > LIMITS.lines) fail(RangeError, `an order has at most ${LIMITS.lines} lines`);
  order.lines.forEach(checkLine);
  checkCoupons(order.coupons ?? []);
  checkShipping(order.shipping);
  return order;
}
