import { formatPeriod } from "../format/date.mjs";
import { formatMoney, formatNumber, formatPercent } from "../format/number.mjs";
import { getLocale } from "../locales/tables.mjs";
import { renderTable } from "./layout.mjs";

function inPeriod(sale, period) {
  return sale.date >= period.from && sale.date <= period.to;
}

export function summarizeSales(sales, period) {
  const byRegion = new Map();
  for (const sale of sales) {
    if (!inPeriod(sale, period)) continue;
    const entry = byRegion.get(sale.region) ?? { region: sale.region, units: 0, revenueCents: 0, costCents: 0 };
    entry.units += sale.units;
    entry.revenueCents += sale.revenueCents;
    entry.costCents += sale.costCents;
    byRegion.set(sale.region, entry);
  }
  const regions = [...byRegion.values()].sort(
    (left, right) => right.revenueCents - left.revenueCents || left.region.localeCompare(right.region, "en")
  );
  const total = regions.reduce(
    (sum, entry) => ({
      units: sum.units + entry.units,
      revenueCents: sum.revenueCents + entry.revenueCents,
      costCents: sum.costCents + entry.costCents
    }),
    { units: 0, revenueCents: 0, costCents: 0 }
  );
  return { regions, total };
}

function marginOf(entry) {
  if (entry.revenueCents === 0) return 0;
  return (entry.revenueCents - entry.costCents) / entry.revenueCents;
}

function cells(name, entry, currency, locale) {
  return [
    name,
    formatNumber(entry.units, locale),
    formatMoney(entry.revenueCents, currency, locale),
    formatPercent(marginOf(entry), locale)
  ];
}

export function buildSalesReport(sales, { locale: tag, period, currency = "EUR" }) {
  const locale = getLocale(tag);
  const { labels } = locale;
  const { regions, total } = summarizeSales(sales, period);
  const heading = [
    `${labels.title} — ${period.name}`,
    `${labels.period}: ${formatPeriod(period.from, period.to, locale)}`,
    ""
  ];
  if (regions.length === 0) return `${[...heading, labels.empty].join("\n")}\n`;
  const columns = [
    { label: labels.region, align: "left" },
    { label: labels.units, align: "right" },
    { label: labels.revenue, align: "right" },
    { label: labels.margin, align: "right" }
  ];
  const rows = regions.map((entry) => cells(entry.region, entry, currency, locale));
  const table = renderTable(columns, rows, cells(labels.total, total, currency, locale));
  return `${[...heading, table].join("\n")}\n`;
}
