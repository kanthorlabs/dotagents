import { DEFAULT_CURRENCY } from "./price.mjs";

function cacheKey({ sku, region, currency = DEFAULT_CURRENCY }) {
  return `${sku}:${region}:${currency}`;
}

export function createPriceCache({ load, clock, ttlMs = 60_000 }) {
  const entries = new Map();
  const stats = { hits: 0, misses: 0 };

  function get(query) {
    const key = cacheKey(query);
    const entry = entries.get(key);
    if (entry && clock() - entry.storedAt < ttlMs) {
      stats.hits += 1;
      return entry.value;
    }
    stats.misses += 1;
    const value = load(query);
    entries.set(key, { value, storedAt: clock() });
    return value;
  }

  function invalidate(query) {
    entries.delete(cacheKey(query));
  }

  function clear() {
    entries.clear();
  }

  return { get, invalidate, clear, stats: () => ({ ...stats, size: entries.size }) };
}

export function bindCacheToStore(cache, store) {
  return store.onChange((event) => cache.invalidate(event.price));
}
