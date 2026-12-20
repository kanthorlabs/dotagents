import { compareEntries, compareScores } from "./compare.mjs";

export function rankEntries(entries) {
  const ordered = [...entries].sort(compareEntries);
  const standings = [];
  ordered.forEach((entry, index) => {
    const previous = standings[index - 1];
    const shared = previous !== undefined && compareScores(ordered[index - 1], entry) === 0;
    standings.push(
      Object.freeze({
        position: index + 1,
        rank: shared ? previous.rank : index + 1,
        player: entry.player,
        score: entry.score,
        achievedAt: entry.achievedAt,
        region: entry.region
      })
    );
  });
  return Object.freeze(standings);
}
