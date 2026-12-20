import { keyFor, lookupKey, parseKey } from "./keys.mjs";

export const DEFAULT_TTL_SECONDS = Object.freeze({ profile: 3600, sessions: 600 });

export function createCache({ clock, ttlSeconds = DEFAULT_TTL_SECONDS }) {
  const entries = new Map();
  const counters = { hits: 0, misses: 0, sets: 0, invalidations: 0 };

  function ttlFor(kind) {
    const seconds = ttlSeconds[kind];
    if (!Number.isInteger(seconds) || seconds < 1) throw new RangeError(`No TTL for ${kind}`);
    return seconds * 1000;
  }

  function read(key) {
    const entry = entries.get(key);
    if (!entry) return undefined;
    if (clock.now() > entry.expiresAt) {
      entries.delete(key);
      return undefined;
    }
    return entry;
  }

  return {
    get(kind, identifier) {
      const entry = read(lookupKey(kind, identifier));
      if (entry) counters.hits += 1;
      else counters.misses += 1;
      return entry?.value;
    },

    set(kind, identifier, value) {
      const storedAt = clock.now();
      entries.set(lookupKey(kind, identifier), { value, storedAt, expiresAt: storedAt + ttlFor(kind) - 1 });
      counters.sets += 1;
      return value;
    },

    invalidate(kind, identifier) {
      const removed = entries.delete(keyFor(kind, identifier));
      if (removed) counters.invalidations += 1;
      return removed;
    },

    async getOrLoad(kind, identifier, load) {
      const cached = this.get(kind, identifier);
      if (cached !== undefined) return cached;
      const value = await load();
      if (value !== undefined) this.set(kind, identifier, value);
      return value;
    },

    keys(kind) {
      return [...entries.keys()].filter((key) => read(key) && parseKey(key).kind === kind);
    },

    stats() {
      return { ...counters, size: entries.size };
    },
  };
}
