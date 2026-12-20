import { dayKey, daysBetween, toMillis } from "../lib/time.mjs";

export const DEFAULT_RETENTION_DAYS = 400;

export function expiredSales({ ledger, stores, now, retentionDays = DEFAULT_RETENTION_DAYS }) {
  if (!Number.isInteger(retentionDays) || retentionDays < 1) throw new RangeError("retentionDays must be >= 1");
  const instant = toMillis(now);
  return ledger.all().filter((sale) => {
    const store = stores.get(sale.store);
    if (!store) return false;
    return daysBetween(dayKey(sale.at, store.offsetMinutes), dayKey(instant, store.offsetMinutes)) >= retentionDays;
  });
}

export function purgeExpired(options) {
  const expired = expiredSales(options);
  const ids = expired.map((sale) => sale.id);
  options.ledger.remove(ids);
  return { removed: ids, remaining: options.ledger.size() };
}
