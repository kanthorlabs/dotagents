const PLAYER_NAME = /^[A-Za-z0-9_-]{3,20}$/;
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/;
const REGIONS = new Set(["eu", "na", "sa", "apac"]);
const MAX_SCORE = 10_000_000;

export class EntryError extends Error {
  constructor(field, value) {
    super(`Invalid ${field}: ${JSON.stringify(value)}`);
    this.name = "EntryError";
    this.field = field;
  }
}

export function playerKey(player) {
  return player.toLowerCase();
}

export function instantOf(entry) {
  return Date.parse(entry.achievedAt);
}

export function parseEntry(raw) {
  const player = typeof raw?.player === "string" ? raw.player.trim() : raw?.player;
  if (typeof player !== "string" || !PLAYER_NAME.test(player)) throw new EntryError("player", raw?.player);
  if (!Number.isInteger(raw.score) || raw.score < 0 || raw.score > MAX_SCORE) throw new EntryError("score", raw.score);
  if (typeof raw.achievedAt !== "string" || !TIMESTAMP.test(raw.achievedAt) || Number.isNaN(Date.parse(raw.achievedAt))) {
    throw new EntryError("achievedAt", raw.achievedAt);
  }
  const region = raw.region ?? "eu";
  if (!REGIONS.has(region)) throw new EntryError("region", raw.region);
  return Object.freeze({ player, score: raw.score, achievedAt: raw.achievedAt, region });
}

export function betterEntry(current, candidate) {
  if (!current) return candidate;
  if (candidate.score !== current.score) return candidate.score > current.score ? candidate : current;
  return instantOf(candidate) < instantOf(current) ? candidate : current;
}
