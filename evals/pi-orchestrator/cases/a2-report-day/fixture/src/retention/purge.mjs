import { dayKey, daysBetween, toMillis } from "../lib/time.mjs";

export const DEFAULT_RETENTION_DAYS = 400;

export function expiredSales({ ledger, stores, now, retentionDays = DEFAULT_RETENTION_DAYS }) {
  if (!Number.isInteger(retentionDays) || retentionDays < 1) throw new RangeError("retentionDays must be >= 1");
  const today = dayKey(toMillis(now));
  return ledger.all().filter((sale) => {
    if (!stores.has(sale.store)) return false;
    return daysBetween(dayKey(sale.at), today) >= retentionDays;
  });
}

export function purgeExpired(options) {
  const expired = expiredSales(options);
  const ids = expired.map((sale) => sale.id);
  options.ledger.remove(ids);
  return { removed: ids, remaining: options.ledger.size() };
}
