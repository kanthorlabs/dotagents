import assert from "node:assert/strict";
import test from "node:test";
import { formatMoney, formatNumber, formatPercent } from "../src/format/number.mjs";
import { getLocale } from "../src/locales/tables.mjs";
import { buildSalesReport } from "../src/report/sales.mjs";

const QUARTER_ONE = { name: "T1 2026", from: "2026-01-01", to: "2026-03-31" };

const SALES = [
  { region: "Nord", date: "2026-01-15", units: 704, revenueCents: 2816000, costCents: 1900800 },
  { region: "Nord", date: "2026-03-02", units: 500, revenueCents: 2000000, costCents: 1350000 },
  { region: "Île-de-France", date: "2026-02-10", units: 2381, revenueCents: 12745990, costCents: 9112345 },
  { region: "Sud", date: "2026-01-31", units: 96, revenueCents: 412050, costCents: 398000 },
  { region: "Ouest", date: "2026-03-31", units: 15, revenueCents: 89900, costCents: 101200 },
  { region: "Nord", date: "2025-12-31", units: 10, revenueCents: 50000, costCents: 10000 },
  { region: "Sud", date: "2026-04-01", units: 4, revenueCents: 16000, costCents: 9000 }
];

const SALES_B = [
  { region: "Export", date: "2026-05-04", units: 31250, revenueCents: 123456789, costCents: 98765432 },
  { region: "Rhône-Alpes", date: "2026-04-20", units: 1500, revenueCents: 2250075, costCents: 1350000 },
  { region: "Avoirs", date: "2026-06-30", units: -3, revenueCents: -45000, costCents: -30000 },
  { region: "Bretagne", date: "2026-06-01", units: 7, revenueCents: 0, costCents: 1200 },
  { region: "Export", date: "2026-07-01", units: 9, revenueCents: 9900, costCents: 100 }
];

function quarterTwo(name) {
  return { name, from: "2026-04-01", to: "2026-06-30" };
}

test("the US report matches the approved snapshot", () => {
  assert.equal(buildSalesReport(SALES, { locale: "en-US", period: { ...QUARTER_ONE, name: "Q1 2026" } }), "Sales report — Q1 2026\nPeriod: 01/01/2026 – 03/31/2026\n\nRegion         Units      Revenue  Margin\n-------------  -----  -----------  ------\nÎle-de-France  2,381  €127,459.90   28.5%\nNord           1,204   €48,160.00   32.5%\nSud               96    €4,120.50    3.4%\nOuest             15      €899.00  -12.6%\n=============  =====  ===========  ======\nTotal          3,696  €180,639.40   28.8%\n");
});

test("a US report with other data keeps commas and dots", () => {
  assert.equal(buildSalesReport(SALES_B, { locale: "en-US", period: quarterTwo("Q2 2026") }), "Sales report — Q2 2026\nPeriod: 04/01/2026 – 06/30/2026\n\nRegion        Units        Revenue  Margin\n-----------  ------  -------------  ------\nExport       31,250  €1,234,567.89   20.0%\nRhône-Alpes   1,500     €22,500.75   40.0%\nBretagne          7          €0.00    0.0%\nAvoirs           -3       -€450.00   33.3%\n===========  ======  =============  ======\nTotal        32,754  €1,256,618.64   20.4%\n");
});

test("US numbers, amounts, and percentages are unchanged", () => {
  const us = getLocale("en-US");
  assert.equal(formatNumber(1234567.891, us, { decimals: 2 }), "1,234,567.89");
  assert.equal(formatNumber(-1000, us), "-1,000");
  assert.equal(formatNumber(0.5, us, { decimals: 3 }), "0.500");
  assert.equal(formatMoney(-125050, "USD", us), "-$1,250.50");
  assert.equal(formatMoney(99, "JPY", us), "JPY0.99");
  assert.equal(formatPercent(1, us), "100.0%");
});
