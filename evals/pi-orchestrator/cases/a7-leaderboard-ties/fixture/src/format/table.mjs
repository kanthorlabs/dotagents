function isTied(standings, index) {
  const { rank } = standings[index];
  return standings[index - 1]?.rank === rank || standings[index + 1]?.rank === rank;
}

export function renderStandings(standings, { title = "Leaderboard" } = {}) {
  const rows = standings.map((row, index) => [
    isTied(standings, index) ? `=${row.rank}` : String(row.rank),
    row.player,
    row.score.toLocaleString("en-US"),
    row.region.toUpperCase()
  ]);
  const header = ["#", "Player", "Score", "Region"];
  const widths = header.map((label, column) => Math.max(label.length, ...rows.map((row) => row[column].length)));
  const format = (cells) =>
    cells
      .map((cell, column) => (column === 2 ? cell.padStart(widths[column]) : cell.padEnd(widths[column])))
      .join("  ")
      .trimEnd();
  return [title, format(header), ...rows.map(format)].join("\n");
}
