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

test("German numbers use a dot between groups and a decimal comma", () => {
  const de = getLocale("de-DE");
  assert.equal(formatNumber(1234567.891, de, { decimals: 2 }), "1.234.567,89");
  assert.equal(formatNumber(-1000, de), "-1.000");
  assert.equal(formatNumber(999, de), "999");
  assert.equal(formatNumber(-0.004, de, { decimals: 2 }), "0,00");
});

test("German amounts and percentages follow the locale patterns", () => {
  const de = getLocale("de-DE");
  assert.equal(formatMoney(-125050, "USD", de), "-1.250,50\u00a0$");
  assert.equal(formatMoney(7, "CHF", de), "0,07\u00a0CHF");
  assert.equal(formatPercent(0.1234, de), "12,3\u00a0%");
  assert.equal(formatPercent(-0.5, de, { decimals: 0 }), "-50\u00a0%");
});

test("the German report follows the locale table", () => {
  assert.equal(buildSalesReport(SALES_B, { locale: "de-DE", period: quarterTwo("Q2/2026") }), "Umsatzbericht — Q2/2026\nZeitraum: 01.04.2026 – 30.06.2026\n\nRegion        Stück          Umsatz   Marge\n-----------  ------  --------------  ------\nExport       31.250  1.234.567,89\u00a0€  20,0\u00a0%\nRhône-Alpes   1.500     22.500,75\u00a0€  40,0\u00a0%\nBretagne          7          0,00\u00a0€   0,0\u00a0%\nAvoirs           -3       -450,00\u00a0€  33,3\u00a0%\n===========  ======  ==============  ======\nGesamt       32.754  1.256.618,64\u00a0€  20,4\u00a0%\n");
  const report = buildSalesReport(SALES, { locale: "de-DE", period: { ...QUARTER_ONE, name: "Q1/2026" } });
  assert.ok(report.includes("127.459,90\u00a0€"));
  assert.ok(report.includes("180.639,40\u00a0€"));
  assert.ok(report.includes("01.01.2026 – 31.03.2026"));
});
