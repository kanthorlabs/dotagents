import { addDays, dayKey, toMillis } from "./time.mjs";

const MINUTE_MS = 60_000;

export function storeDay(value, store) {
  return dayKey(toMillis(value) + store.offsetMinutes * MINUTE_MS);
}

export function storeCutoffDay(now, store, retentionDays) {
  return addDays(storeDay(now, store), -retentionDays);
}
