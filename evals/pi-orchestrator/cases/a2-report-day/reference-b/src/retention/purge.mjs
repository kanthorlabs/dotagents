import { storeCutoffDay, storeDay } from "../lib/store-day.mjs";

export const DEFAULT_RETENTION_DAYS = 400;

export function expiredSales({ ledger, stores, now, retentionDays = DEFAULT_RETENTION_DAYS }) {
  if (!Number.isInteger(retentionDays) || retentionDays < 1) throw new RangeError("retentionDays must be >= 1");
  const cutoffs = new Map();
  for (const store of stores.values()) cutoffs.set(store.code, storeCutoffDay(now, store, retentionDays));
  return ledger.all().filter((sale) => {
    const cutoff = cutoffs.get(sale.store);
    return cutoff !== undefined && storeDay(sale.at, stores.get(sale.store)) <= cutoff;
  });
}

export function purgeExpired(options) {
  const expired = expiredSales(options);
  const ids = expired.map((sale) => sale.id);
  options.ledger.remove(ids);
  return { removed: ids, remaining: options.ledger.size() };
}
