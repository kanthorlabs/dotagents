import { instantOf } from "../model/entry.mjs";

export function compareScores(left, right) {
  return right.score - left.score;
}

export function compareEntries(left, right) {
  return (
    compareScores(left, right) ||
    instantOf(left) - instantOf(right) ||
    compareNames(left.player, right.player)
  );
}

function compareNames(left, right) {
  const a = left.toLowerCase();
  const b = right.toLowerCase();
  if (a === b) return 0;
  return a < b ? -1 : 1;
}
