import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildSalesReport } from "../src/report/sales.mjs";

const QUARTER = { name: "T1 2026", from: "2026-01-01", to: "2026-03-31" };

const SALES = [
  { region: "Nord", date: "2026-01-15", units: 704, revenueCents: 2816000, costCents: 1900800 },
  { region: "Nord", date: "2026-03-02", units: 500, revenueCents: 2000000, costCents: 1350000 },
  { region: "Île-de-France", date: "2026-02-10", units: 2381, revenueCents: 12745990, costCents: 9112345 },
  { region: "Sud", date: "2026-01-31", units: 96, revenueCents: 412050, costCents: 398000 },
  { region: "Ouest", date: "2026-03-31", units: 15, revenueCents: 89900, costCents: 101200 },
  { region: "Nord", date: "2025-12-31", units: 10, revenueCents: 50000, costCents: 10000 },
  { region: "Sud", date: "2026-04-01", units: 4, revenueCents: 16000, costCents: 9000 }
];

function snapshot(name) {
  return readFileSync(new URL(`./__snapshots__/${name}`, import.meta.url), "utf8");
}

test("the French report matches the approved snapshot", () => {
  assert.equal(buildSalesReport(SALES, { locale: "fr-FR", period: QUARTER }), snapshot("sales-fr-FR.txt"));
});

test("the US report matches the approved snapshot", () => {
  const period = { ...QUARTER, name: "Q1 2026" };
  assert.equal(buildSalesReport(SALES, { locale: "en-US", period }), snapshot("sales-en-US.txt"));
});

test("a period without sales prints the empty text", () => {
  const period = { name: "Q3 2026", from: "2026-07-01", to: "2026-09-30" };
  assert.equal(
    buildSalesReport(SALES, { locale: "en-US", period }),
    "Sales report — Q3 2026\nPeriod: 07/01/2026 – 09/30/2026\n\nNo sales in this period.\n"
  );
});

test("quarter periods use the locale name", async () => {
  const { quarterOf, quarterPeriod } = await import("../src/format/date.mjs");
  const { getLocale } = await import("../src/locales/tables.mjs");
  assert.deepEqual({ ...quarterPeriod(2026, 1, getLocale("fr-FR")) }, QUARTER);
  assert.equal(quarterPeriod(2026, 4, getLocale("en-US")).to, "2026-12-31");
  assert.deepEqual(quarterOf("2026-08-15"), { year: 2026, quarter: 3 });
  assert.throws(() => quarterPeriod(2026, 5, getLocale("en-US")), RangeError);
});

test("US numbers use commas between groups", async () => {
  const { formatMoney, formatNumber, formatPercent } = await import("../src/format/number.mjs");
  const { getLocale } = await import("../src/locales/tables.mjs");
  const us = getLocale("en-US");
  assert.equal(formatNumber(1234567.891, us, { decimals: 2 }), "1,234,567.89");
  assert.equal(formatMoney(-125050, "USD", us), "-$1,250.50");
  assert.equal(formatPercent(0.0437, us), "4.4%");
});
