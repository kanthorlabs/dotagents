const PREFIXES = new Set(["evt", "inv", "cus", "sub"]);
const PUBLIC_ID_PATTERN = /^([a-z]{3})_(\d{6,})$/;

export function publicId(prefix, internalId) {
  if (!PREFIXES.has(prefix)) throw new RangeError(`Unknown id prefix ${prefix}`);
  if (!Number.isInteger(internalId) || internalId < 1) throw new RangeError(`Invalid internal id ${internalId}`);
  return `${prefix}_${String(internalId).padStart(6, "0")}`;
}

export function parsePublicId(value, prefix) {
  const match = PUBLIC_ID_PATTERN.exec(value);
  if (!match || match[1] !== prefix) throw new RangeError(`Not a ${prefix} id: ${value}`);
  return Number(match[2]);
}

export function createIdSource(start = 0) {
  let last = start;
  return {
    next(prefix) {
      last += 1;
      return publicId(prefix, last);
    },
  };
}
