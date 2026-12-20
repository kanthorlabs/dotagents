import { playerKey } from "../model/entry.mjs";

export function movement(previous, current) {
  const before = new Map(previous.map((row) => [playerKey(row.player), row]));
  const now = new Set(current.map((row) => playerKey(row.player)));
  const rows = current.map((row) => {
    const earlier = before.get(playerKey(row.player));
    if (!earlier) return Object.freeze({ player: row.player, position: row.position, change: "new", delta: null });
    const delta = earlier.position - row.position;
    const change = delta > 0 ? "up" : delta < 0 ? "down" : "same";
    return Object.freeze({ player: row.player, position: row.position, change, delta });
  });
  const dropped = previous
    .filter((row) => !now.has(playerKey(row.player)))
    .map((row) => Object.freeze({ player: row.player, position: null, change: "dropped", delta: null }));
  return Object.freeze([...rows, ...dropped]);
}

export function movementLine(row) {
  switch (row.change) {
    case "new":
      return `${row.position}. ${row.player} (new)`;
    case "dropped":
      return `-- ${row.player} (dropped)`;
    case "same":
      return `${row.position}. ${row.player} (=)`;
    default:
      return `${row.position}. ${row.player} (${row.delta > 0 ? "+" : ""}${row.delta})`;
  }
}
