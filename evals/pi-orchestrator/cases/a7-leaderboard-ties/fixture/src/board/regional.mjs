import { betterEntry, playerKey } from "../model/entry.mjs";
import { rankEntries } from "../ranking/rank.mjs";

export function mergeBoards(boards) {
  const seasons = new Set(boards.map((board) => board.season.id));
  if (seasons.size > 1) throw new RangeError(`Cannot merge boards of seasons ${[...seasons].join(", ")}`);
  const best = new Map();
  for (const board of boards) {
    for (const entry of board.entries()) {
      const key = playerKey(entry.player);
      best.set(key, betterEntry(best.get(key), entry));
    }
  }
  return rankEntries([...best.values()]);
}

export function regionShares(standings) {
  const counts = new Map();
  for (const row of standings) counts.set(row.region, (counts.get(row.region) ?? 0) + 1);
  return [...counts.entries()]
    .map(([region, players]) => ({ region, players, share: players / standings.length }))
    .sort((left, right) => right.players - left.players || left.region.localeCompare(right.region, "en"));
}
