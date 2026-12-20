import assert from "node:assert/strict";
import test from "node:test";
import { buildInvoice, estimate, invoiceEntry, quote, refundAmount, refundEntry } from "../src/index.mjs";

const DESK_ORDER = {
  region: "US",
  currency: "USD",
  lines: [{ sku: "PEN", quantity: 2, unitPrice: 1250 }, { sku: "PAD", quantity: 3, unitPrice: 899 }],
  shipping: { method: "standard", weightGrams: 1200 }
};

const INK_ORDER = {
  region: "DE",
  currency: "EUR",
  lines: [{ sku: "INK", quantity: 20, unitPrice: 250 }],
  shipping: { method: "express", weightGrams: 2000 }
};

const BOX_ORDER = {
  region: "US",
  currency: "USD",
  lines: [{ sku: "BOX", quantity: 60, unitPrice: 400 }],
  coupons: [],
  shipping: { method: "standard", weightGrams: 9000 }
};

test("quote: 2 lines with standard shipping", () => {
  assert.deepEqual(quote(DESK_ORDER), {
    currency: "USD",
    lines: [{ number: 1, sku: "PEN", quantity: 2, amount: 2500 }, { number: 2, sku: "PAD", quantity: 3, amount: 2697 }],
    subtotal: 5197,
    shipping: 919,
    tax: 0,
    discount: 0,
    total: 6116,
    rules: ["shipping-standard"]
  });
});

test("quote: a volume discount, express shipping and tax", () => {
  const priced = quote(INK_ORDER);
  assert.deepEqual(priced.lines, [{ number: 1, sku: "INK", quantity: 20, amount: 4750 }]);
  assert.equal(priced.shipping, 2999);
  assert.equal(priced.tax, 1472);
  assert.equal(priced.total, 9221);
  assert.deepEqual(priced.rules, ["volume-5", "shipping-express", "tax-DE"]);
});

test("quote: a large order ships free", () => {
  const priced = quote(BOX_ORDER);
  assert.equal(priced.subtotal, 21600);
  assert.equal(priced.shipping, 0);
  assert.equal(priced.total, 21600);
  assert.deepEqual(priced.rules, ["volume-10", "free-shipping"]);
});

test("quote: a pickup in Norway pays tax and no shipping", () => {
  const priced = quote({
    region: "NO",
    currency: "NOK",
    lines: [{ sku: "LAMP", quantity: 1, unitPrice: 45000 }, { sku: "BULB", quantity: 4, unitPrice: 3900 }],
    shipping: { method: "pickup", weightGrams: 0 }
  });
  assert.equal(priced.subtotal, 60600);
  assert.equal(priced.tax, 15150);
  assert.equal(priced.total, 75750);
  assert.deepEqual(priced.rules, ["tax-NO"]);
});

test("quote: a fixed coupon reduces the total", () => {
  const priced = quote({
    region: "US",
    currency: "USD",
    lines: [{ sku: "MUG", quantity: 6, unitPrice: 1100 }, { sku: "TEA", quantity: 2, unitPrice: 650 }],
    coupons: ["FLAT500"],
    shipping: { method: "pickup", weightGrams: 0 }
  });
  assert.equal(priced.subtotal, 7900);
  assert.equal(priced.discount, 500);
  assert.equal(priced.total, 7400);
  assert.deepEqual(priced.rules, ["coupon-FLAT500"]);
});

test("quote: an order in yen", () => {
  const priced = quote({
    region: "JP",
    currency: "JPY",
    lines: [{ sku: "FAN", quantity: 3, unitPrice: 120000 }],
    shipping: { method: "pickup", weightGrams: 0 }
  });
  assert.equal(priced.tax, 36000);
  assert.equal(priced.total, 396000);
});

test("estimate: flat shipping", () => {
  assert.deepEqual(estimate(DESK_ORDER), { currency: "USD", subtotal: 5197, shipping: 499, tax: 0, total: 5696, rules: ["shipping"] });
});

test("estimate: a volume discount and tax", () => {
  assert.deepEqual(estimate(INK_ORDER), { currency: "EUR", subtotal: 4750, shipping: 1299, tax: 1149, total: 7198, rules: ["volume", "shipping", "tax"] });
});

test("estimate: a large order ships free", () => {
  assert.deepEqual(estimate(BOX_ORDER), { currency: "USD", subtotal: 21600, shipping: 0, tax: 0, total: 21600, rules: ["volume", "free-shipping"] });
});

test("an invoice lists the priced lines and gives a ledger charge", () => {
  const invoice = buildInvoice(DESK_ORDER, { number: "2026-0412", accountId: "OAK-1", issuedAt: Date.UTC(2026, 4, 3, 9) });
  assert.equal(invoice.issuedOn, "2026-05-03");
  assert.deepEqual(invoice.rows, [
    { number: 1, text: "2 x PEN", unitPrice: 1250, amount: 2500 },
    { number: 2, text: "3 x PAD", unitPrice: 899, amount: 2697 },
    { number: null, text: "Shipping (standard)", unitPrice: null, amount: 919 }
  ]);
  assert.equal(refundAmount(invoice, [2]), 2697);
  const entry = invoiceEntry(invoice);
  assert.equal(entry.kind, "charge");
  assert.equal(entry.amount, 6116);
  assert.equal(entry.memo, "Invoice 2026-0412");
});

test("an invoice shows the tax row and the coupon row", () => {
  const order = { ...INK_ORDER, shipping: { method: "pickup", weightGrams: 0 } };
  const taxed = buildInvoice(order, { number: "2026-0413", accountId: "OAK-1", issuedAt: Date.UTC(2026, 4, 3, 23, 30), offsetMinutes: 60 });
  assert.equal(taxed.issuedOn, "2026-05-04");
  assert.deepEqual(taxed.rows, [
    { number: 1, text: "20 x INK", unitPrice: 250, amount: 4750 },
    { number: null, text: "Tax 19%", unitPrice: null, amount: 903 }
  ]);
  const reduced = buildInvoice({ ...BOX_ORDER, coupons: ["FLAT2000"] }, { number: "2026-0414", accountId: "OAK-1", issuedAt: Date.UTC(2026, 4, 4, 9) });
  assert.deepEqual(reduced.rows.at(-1), { number: null, text: "Coupons: FLAT2000 (2000 off)", unitPrice: null, amount: -2000 });
  assert.equal(reduced.total, 19600);
});

test("a refund entry holds the amount of the requested lines", () => {
  const invoice = buildInvoice(DESK_ORDER, { number: "2026-0412", accountId: "OAK-1", issuedAt: Date.UTC(2026, 4, 3, 9) });
  const refund = refundEntry(invoice, { id: "R-1", at: Date.UTC(2026, 4, 9, 9), numbers: [1, 2] });
  assert.equal(refund.kind, "refund");
  assert.equal(refund.amount, 5197);
  assert.equal(refund.accountId, "OAK-1");
  assert.throws(() => refundEntry(invoice, { id: "R-2", at: Date.UTC(2026, 4, 9, 9), numbers: [7] }), RangeError);
});

test("both price functions reject an order that is not valid", () => {
  assert.throws(() => quote({ ...DESK_ORDER, region: "FR" }), RangeError);
  assert.throws(() => quote({ ...DESK_ORDER, lines: [] }), TypeError);
  assert.throws(() => quote({ ...DESK_ORDER, coupons: ["SAVE10", "SAVE10"] }), RangeError);
  assert.throws(() => estimate({ ...DESK_ORDER, currency: "CHF" }), RangeError);
  assert.throws(() => estimate({ ...DESK_ORDER, shipping: { method: "drone", weightGrams: 10 } }), RangeError);
});
