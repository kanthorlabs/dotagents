export const CACHE_KINDS = Object.freeze(["profile", "sessions"]);

export class CacheKeyError extends Error {
  constructor(message) {
    super(message);
    this.name = "CacheKeyError";
  }
}

export function normalizeIdentifier(identifier) {
  if (typeof identifier !== "string") throw new CacheKeyError("Cache identifier must be a string");
  const normalized = identifier.trim().toLowerCase();
  if (normalized === "") throw new CacheKeyError("Cache identifier must not be empty");
  return normalized;
}

export function keyFor(kind, identifier) {
  if (!CACHE_KINDS.includes(kind)) throw new CacheKeyError(`Unknown cache kind ${kind}`);
  if (typeof identifier !== "string" || identifier === "") {
    throw new CacheKeyError(`Invalid identifier for ${kind}`);
  }
  return `${kind}:${identifier}`;
}

export function lookupKey(kind, identifier) {
  return keyFor(kind, normalizeIdentifier(identifier));
}

export function parseKey(key) {
  const separator = key.indexOf(":");
  if (separator < 1) throw new CacheKeyError(`Malformed key ${key}`);
  return { kind: key.slice(0, separator), identifier: key.slice(separator + 1) };
}
