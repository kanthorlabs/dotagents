import { instantOf } from "../model/entry.mjs";

function sortKey(entry) {
  return { score: entry.score, instant: instantOf(entry), name: entry.player.toLowerCase() };
}

function byKey(left, right) {
  if (left.key.score !== right.key.score) return right.key.score - left.key.score;
  if (left.key.instant !== right.key.instant) return left.key.instant - right.key.instant;
  if (left.key.name === right.key.name) return 0;
  return left.key.name < right.key.name ? -1 : 1;
}

export function rankEntries(entries) {
  const ordered = entries.map((entry) => ({ entry, key: sortKey(entry) })).sort(byKey);
  let rank = 0;
  let lastScore;
  return Object.freeze(
    ordered.map(({ entry }, index) => {
      if (entry.score !== lastScore) {
        rank = index + 1;
        lastScore = entry.score;
      }
      return Object.freeze({
        position: index + 1,
        rank,
        player: entry.player,
        score: entry.score,
        achievedAt: entry.achievedAt,
        region: entry.region
      });
    })
  );
}
