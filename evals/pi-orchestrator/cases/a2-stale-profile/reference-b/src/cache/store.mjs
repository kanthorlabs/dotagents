import { lookupKey, parseKey } from "./keys.mjs";

export const DEFAULT_TTL_SECONDS = Object.freeze({ profile: 3600, sessions: 600 });

class Entry {
  constructor(value, storedAt, ttlMs) {
    this.value = value;
    this.storedAt = storedAt;
    this.expiresAt = storedAt + ttlMs - 1;
  }

  freshAt(now) {
    return now <= this.expiresAt;
  }
}

export function createCache({ clock, ttlSeconds = DEFAULT_TTL_SECONDS }) {
  const entries = new Map();
  const counters = { hits: 0, misses: 0, sets: 0, invalidations: 0 };

  function ttlFor(kind) {
    const seconds = ttlSeconds[kind];
    if (!Number.isInteger(seconds) || seconds < 1) throw new RangeError(`No TTL for ${kind}`);
    return seconds * 1000;
  }

  function fresh(key) {
    const entry = entries.get(key);
    if (entry && !entry.freshAt(clock.now())) entries.delete(key);
    return entries.get(key);
  }

  const cache = {
    get(kind, identifier) {
      const entry = fresh(lookupKey(kind, identifier));
      counters[entry ? "hits" : "misses"] += 1;
      return entry?.value;
    },

    set(kind, identifier, value) {
      entries.set(lookupKey(kind, identifier), new Entry(value, clock.now(), ttlFor(kind)));
      counters.sets += 1;
      return value;
    },

    invalidate(kind, identifier) {
      const removed = entries.delete(lookupKey(kind, identifier));
      if (removed) counters.invalidations += 1;
      return removed;
    },

    async getOrLoad(kind, identifier, load) {
      const cached = cache.get(kind, identifier);
      if (cached !== undefined) return cached;
      const value = await load();
      if (value !== undefined) cache.set(kind, identifier, value);
      return value;
    },

    keys(kind) {
      return [...entries.keys()].filter((key) => fresh(key) && parseKey(key).kind === kind);
    },

    stats() {
      return { ...counters, size: entries.size };
    },
  };

  return cache;
}
