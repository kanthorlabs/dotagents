import { betterEntry, parseEntry, playerKey } from "../model/entry.mjs";
import { rankEntries } from "../ranking/rank.mjs";
import { inSeason, SeasonError } from "./season.mjs";

export function createLeaderboard({ season, banned = [] }) {
  const best = new Map();
  const blocked = new Set(banned.map(playerKey));
  let cache = null;

  function submit(raw) {
    const entry = parseEntry(raw);
    if (!inSeason(season, entry)) throw new SeasonError(`Entry of ${entry.player} is outside season ${season.id}`);
    const key = playerKey(entry.player);
    if (blocked.has(key)) return false;
    const current = best.get(key);
    const winner = betterEntry(current, entry);
    if (winner === current) return false;
    best.set(key, winner);
    cache = null;
    return true;
  }

  function ban(player) {
    const key = playerKey(player);
    blocked.add(key);
    if (best.delete(key)) cache = null;
  }

  function standings() {
    cache ??= rankEntries([...best.values()]);
    return cache;
  }

  function top(count) {
    if (!Number.isInteger(count) || count < 1) throw new RangeError(`Invalid count ${count}`);
    return standings().slice(0, count);
  }

  function positionOf(player) {
    const key = playerKey(player);
    return standings().find((row) => playerKey(row.player) === key);
  }

  function entries() {
    return [...best.values()];
  }

  return Object.freeze({ season, submit, ban, standings, top, positionOf, entries });
}
