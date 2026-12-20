import { bindCacheToStore, createPriceCache } from "./cache.mjs";
import { decode, encode } from "./codec/registry.mjs";
import { changedPrices } from "./price.mjs";
import { PriceStore } from "./store.mjs";

export function createCatalog({ clock, ttlMs } = {}) {
  const store = new PriceStore();
  const cache = createPriceCache({ load: (query) => store.get(query), clock: clock ?? (() => 0), ttlMs });
  bindCacheToStore(cache, store);

  function lookup(query) {
    return cache.get(query);
  }

  function importPrices(format, text) {
    const incoming = decode(format, text);
    const changed = changedPrices(store.list(), incoming);
    store.putAll(changed);
    return { received: incoming.length, changed: changed.length };
  }

  function exportPrices(format, filter) {
    return encode(format, store.list(filter));
  }

  function reprice({ sku, region, percent, validFrom }) {
    if (!Number.isFinite(percent) || percent <= -100) throw new RangeError(`invalid percent: ${percent}`);
    const targets = store.list({ sku, region });
    return targets.map((price) => store.put({
      ...price,
      amountCents: Math.round((price.amountCents * (100 + percent)) / 100),
      validFrom: validFrom ?? price.validFrom
    }));
  }

  function regionsOf(sku) {
    return [...new Set(store.list({ sku }).map((price) => price.region))];
  }

  return { store, cache, lookup, importPrices, exportPrices, reprice, regionsOf };
}
