import { dayKey, eachDay, localClock, parseDay } from "../lib/time.mjs";
import { requireStore } from "../stores/load.mjs";

function topItems(sales, limit) {
  const quantities = new Map();
  for (const sale of sales) {
    for (const item of sale.items) quantities.set(item.sku, (quantities.get(item.sku) ?? 0) + item.quantity);
  }
  return [...quantities]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([sku, quantity]) => ({ sku, quantity }));
}

function summarize(store, day, sales) {
  const totalCents = sales.reduce((sum, sale) => sum + sale.amountCents, 0);
  return {
    store: store.code,
    day,
    currency: store.currency,
    salesCount: sales.length,
    totalCents,
    averageCents: sales.length === 0 ? 0 : Math.round(totalCents / sales.length),
    firstSale: sales.length === 0 ? null : localClock(sales[0].at, store.offsetMinutes),
    lastSale: sales.length === 0 ? null : localClock(sales.at(-1).at, store.offsetMinutes),
    saleIds: sales.map((sale) => sale.id),
    topItems: topItems(sales, 3),
  };
}

function groupByDay(sales, offsetMinutes) {
  const groups = new Map();
  for (const sale of sales) {
    const key = dayKey(sale.at, offsetMinutes);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(sale);
  }
  return groups;
}

export function dailyReport({ ledger, stores, storeCode, day }) {
  parseDay(day);
  const store = requireStore(stores, storeCode);
  const sales = groupByDay(ledger.forStore(store.code), store.offsetMinutes).get(day) ?? [];
  return summarize(store, day, sales);
}

export function rangeReport({ ledger, stores, storeCode, from, to }) {
  const store = requireStore(stores, storeCode);
  const groups = groupByDay(ledger.forStore(store.code), store.offsetMinutes);
  const days = eachDay(from, to).map((day) => summarize(store, day, groups.get(day) ?? []));
  return {
    store: store.code,
    from,
    to,
    currency: store.currency,
    totalCents: days.reduce((sum, report) => sum + report.totalCents, 0),
    days,
  };
}
