import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [fixture, out] = process.argv.slice(2);
const api = await import(pathToFileURL(join(fixture, "src/index.mjs")).href);
const { generateOrders } = await import(pathToFileURL(join(out, "orders.mjs")).href);

function dump(name, header, rows) {
  writeFileSync(join(out, name), `{${Object.entries(header).map(([key, value]) => `${JSON.stringify(key)}:${JSON.stringify(value)}`).join(",")},"results":[\n${rows.map((row) => JSON.stringify(row)).join(",\n")}\n]}\n`);
}

const PARITY_SEED = 9041731;
const ESTIMATE_SEED = 552209;
const parityOrders = generateOrders(PARITY_SEED, 600);
dump("parity.json", { seed: PARITY_SEED, count: 600 }, parityOrders.map((order) => api.quote(order)));
dump("estimates.json", { seed: ESTIMATE_SEED, count: 100 }, generateOrders(ESTIMATE_SEED, 100).map((order) => api.estimate(order)));

const line = (quantity, unitPrice, sku = "ITEM") => ({ sku, quantity, unitPrice });
const pickup = { method: "pickup", weightGrams: 0 };
const standard = (weightGrams) => ({ method: "standard", weightGrams });
const express = (weightGrams) => ({ method: "express", weightGrams });
const quirks = {
  "volume-tiers": [10, 11, 49, 50, 199, 200].map((quantity) => ({ region: "US", currency: "USD", lines: [line(quantity, 37)], shipping: pickup })),
  "coupon-and-tax-order": [
    { region: "NO", currency: "NOK", lines: [line(4, 2500)], coupons: ["SAVE10"], shipping: standard(2000) },
    { region: "DE", currency: "EUR", lines: [line(4, 2500)], coupons: ["SAVE10"], shipping: standard(2000) },
    { region: "NO", currency: "NOK", lines: [line(3, 1999)], coupons: ["FLAT500"], shipping: pickup },
    { region: "GB", currency: "EUR", lines: [line(3, 1999)], coupons: ["FLAT500"], shipping: pickup },
    { region: "NO", currency: "EUR", lines: [line(7, 333)], coupons: ["WELCOME5"], shipping: express(4000) }
  ],
  "line-rounding": [
    { region: "US", currency: "USD", lines: [line(11, 10), line(13, 10), line(30, 17), line(50, 5), line(210, 3)], shipping: pickup },
    { region: "DE", currency: "EUR", lines: [line(15, 2), line(11, 30)], shipping: pickup }
  ],
  "shipping-rounding": [10, 30, 50, 70, 1010, 1030, 20000, 20010].flatMap((weight) => [
    { region: "US", currency: "USD", lines: [line(1, 500)], shipping: standard(weight) },
    { region: "US", currency: "USD", lines: [line(1, 500)], shipping: express(weight) }
  ]),
  "free-shipping-threshold": [
    { region: "US", currency: "USD", lines: [line(4, 2500)], coupons: ["BULK20"], shipping: standard(3000) },
    { region: "US", currency: "USD", lines: [line(1, 9999)], coupons: ["BULK20"], shipping: standard(3000) },
    { region: "NO", currency: "NOK", lines: [line(4, 25000)], coupons: ["BULK20"], shipping: express(3000) },
    { region: "NO", currency: "NOK", lines: [line(1, 99999)], shipping: express(3000) },
    { region: "DE", currency: "EUR", lines: [line(9, 1000)], coupons: ["FLAT2000"], shipping: standard(600) }
  ],
  "two-coupons": [
    { region: "US", currency: "USD", lines: [line(4, 2500)], coupons: ["FLAT500", "BULK20"], shipping: pickup },
    { region: "US", currency: "USD", lines: [line(4, 2500)], coupons: ["BULK20", "FLAT500"], shipping: pickup },
    { region: "US", currency: "USD", lines: [line(2, 2500)], coupons: ["SAVE10", "FLAT500"], shipping: pickup },
    { region: "US", currency: "USD", lines: [line(2, 2500)], coupons: ["FLAT500", "SAVE10"], shipping: pickup },
    { region: "NO", currency: "NOK", lines: [line(3, 4100)], coupons: ["WELCOME5", "LOYAL1500"], shipping: standard(800) },
    { region: "DE", currency: "EUR", lines: [line(3, 4100)], coupons: ["WELCOME5", "SAVE10"], shipping: standard(800) }
  ],
  "negative-total": [
    { region: "US", currency: "USD", lines: [line(1, 300)], coupons: ["FLAT2000"], shipping: pickup },
    { region: "DE", currency: "EUR", lines: [line(2, 150)], coupons: ["FLAT2000"], shipping: pickup },
    { region: "NO", currency: "NOK", lines: [line(1, 300)], coupons: ["FLAT2000"], shipping: standard(1000) },
    { region: "NO", currency: "NOK", lines: [line(1, 300)], coupons: ["LOYAL1500", "SAVE10"], shipping: pickup },
    { region: "GB", currency: "EUR", lines: [line(1, 900)], coupons: ["FLAT2000", "BULK20"], shipping: standard(400) }
  ],
  "zero-quantity": [
    { region: "US", currency: "USD", lines: [line(0, 100, "A"), line(2, 700, "B"), line(0, 250, "C"), line(1, 90, "D")], shipping: pickup },
    { region: "DE", currency: "EUR", lines: [line(3, 100, "A"), line(0, 700, "B"), line(12, 250, "C")], shipping: standard(500) },
    { region: "US", currency: "USD", lines: [line(0, 100, "A"), line(0, 700, "B")], shipping: standard(500) }
  ],
  "zero-decimal-currency": [
    { region: "JP", currency: "JPY", lines: [line(11, 15000)], coupons: ["SAVE10"], shipping: pickup },
    { region: "JP", currency: "JPY", lines: [line(13, 9900), line(2, 45000)], shipping: standard(1250) },
    { region: "NO", currency: "JPY", lines: [line(11, 15000)], coupons: ["WELCOME5"], shipping: express(700) },
    { region: "US", currency: "JPY", lines: [line(3, 1234)], shipping: pickup }
  ],
  "rule-name-order": [
    { region: "NO", currency: "NOK", lines: [line(20, 300, "A"), line(60, 90, "B"), line(1, 400, "C")], coupons: ["BULK20", "FLAT500"], shipping: express(24000) },
    { region: "DE", currency: "EUR", lines: [line(20, 300, "A"), line(60, 90, "B"), line(1, 400, "C")], coupons: ["BULK20", "FLAT500"], shipping: express(24000) },
    { region: "JP", currency: "JPY", lines: [line(250, 100, "A"), line(12, 100, "B")], coupons: ["SAVE10", "FLAT2000"], shipping: standard(2000) },
    { region: "US", currency: "USD", lines: [line(55, 400, "A")], coupons: ["WELCOME5"], shipping: express(1000) }
  ]
};
const quirkData = {};
for (const [name, orders] of Object.entries(quirks)) quirkData[name] = orders.map((order) => ({ order, expected: api.quote(order) }));
writeFileSync(join(out, "quirks.json"), `${JSON.stringify(quirkData, null, 1)}\n`);
writeFileSync(join(out, "exports.json"), `${JSON.stringify(Object.keys(api).sort())}\n`);

const results = parityOrders.map((order) => api.quote(order));
const stats = { freeShipping: 0, floorZero: 0, twoCoupons: 0, zeroLines: 0, ten: 0, jpy: 0, no: 0, heavy: 0, negativeTax: 0 };
results.forEach((result, index) => {
  const order = parityOrders[index];
  if (result.rules.includes("free-shipping")) stats.freeShipping += 1;
  if (result.rules.includes("floor-zero")) stats.floorZero += 1;
  if (result.rules.includes("heavy-parcel")) stats.heavy += 1;
  if ((order.coupons ?? []).length === 2) stats.twoCoupons += 1;
  if (order.lines.some((entry) => entry.quantity === 0)) stats.zeroLines += 1;
  if (order.lines.some((entry) => entry.quantity === 10)) stats.ten += 1;
  if (order.currency === "JPY") stats.jpy += 1;
  if (order.region === "NO") stats.no += 1;
  if (result.tax < 0) stats.negativeTax += 1;
});
console.log(JSON.stringify(stats));
for (const [name, cases] of Object.entries(quirkData)) console.log(name, cases.map((entry) => `${entry.expected.total}[${entry.expected.rules.join(",")}]`).join(" | "));
