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

test("the French report matches the approved snapshot", () => {
  assert.equal(buildSalesReport(SALES, { locale: "fr-FR", period: QUARTER_ONE }), "Rapport des ventes — T1 2026\nPériode: 01/01/2026 – 31/03/2026\n\nRégion         Unités  Chiffre d'affaires    Marge\n-------------  ------  ------------------  -------\nÎle-de-France   2\u202f381        127\u202f459,90\u00a0€   28,5\u202f%\nNord            1\u202f204         48\u202f160,00\u00a0€   32,5\u202f%\nSud                96          4\u202f120,50\u00a0€    3,4\u202f%\nOuest              15            899,00\u00a0€  -12,6\u202f%\n=============  ======  ==================  =======\nTotal           3\u202f696        180\u202f639,40\u00a0€   28,8\u202f%\n");
});

test("a French report with other data follows the locale table", () => {
  assert.equal(buildSalesReport(SALES_B, { locale: "fr-FR", period: quarterTwo("T2 2026") }), "Rapport des ventes — T2 2026\nPériode: 01/04/2026 – 30/06/2026\n\nRégion       Unités  Chiffre d'affaires   Marge\n-----------  ------  ------------------  ------\nExport       31\u202f250      1\u202f234\u202f567,89\u00a0€  20,0\u202f%\nRhône-Alpes   1\u202f500         22\u202f500,75\u00a0€  40,0\u202f%\nBretagne          7              0,00\u00a0€   0,0\u202f%\nAvoirs           -3           -450,00\u00a0€  33,3\u202f%\n===========  ======  ==================  ======\nTotal        32\u202f754      1\u202f256\u202f618,64\u00a0€  20,4\u202f%\n");
});

test("French numbers use a narrow no-break space and a decimal comma", () => {
  const fr = getLocale("fr-FR");
  assert.equal(formatNumber(1234567.891, fr, { decimals: 2 }), "1\u202f234\u202f567,89");
  assert.equal(formatNumber(-98765, fr), "-98\u202f765");
  assert.equal(formatNumber(100, fr, { decimals: 1 }), "100,0");
  assert.equal(formatMoney(100000000, "EUR", fr), "1\u202f000\u202f000,00\u00a0€");
  assert.equal(formatMoney(-2550, "USD", fr), "-25,50\u00a0$US");
  assert.equal(formatPercent(0.0713, fr, { decimals: 2 }), "7,13\u202f%");
});
