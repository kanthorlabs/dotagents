import assert from "node:assert/strict";
import test from "node:test";
import { createLeaderboard } from "../src/board/leaderboard.mjs";
import { mergeBoards } from "../src/board/regional.mjs";
import { defineSeason } from "../src/board/season.mjs";
import { renderStandings } from "../src/format/table.mjs";

const season = defineSeason({ id: "s9", startsAt: "2026-03-01T00:00:00Z", endsAt: "2026-04-01T00:00:00Z" });

function board(entries) {
  const leaderboard = createLeaderboard({ season });
  entries.forEach((entry) => leaderboard.submit(entry));
  return leaderboard;
}

function players(rows) {
  return rows.map((row) => row.player);
}

function permutations(items) {
  if (items.length <= 1) return [items];
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest])
  );
}

const DOC_EXAMPLE = [
  { player: "bea", score: 700, achievedAt: "2026-03-09T12:00:00Z", region: "eu" },
  { player: "dax", score: 900, achievedAt: "2026-03-10T10:00:00Z", region: "eu" },
  { player: "ana", score: 900, achievedAt: "2026-03-10T05:00:00-05:00", region: "na" },
  { player: "juno", score: 1200, achievedAt: "2026-03-10T08:00:00Z", region: "eu" },
  { player: "Rio", score: 900, achievedAt: "2026-03-10T18:30:00+09:00", region: "apac" }
];

test("equal scores compare the achievedAt instant across offsets", () => {
  const leaderboard = board([
    { player: "kira", score: 500, achievedAt: "2026-03-05T20:00:00+09:00", region: "apac" },
    { player: "max", score: 500, achievedAt: "2026-03-05T06:15:00-05:00", region: "na" },
    { player: "lou", score: 500, achievedAt: "2026-03-05T10:30:00Z", region: "eu" }
  ]);
  assert.deepEqual(players(leaderboard.standings()), ["lou", "kira", "max"]);
});

test("the same instant falls back to the name without regard to case", () => {
  const leaderboard = board([
    { player: "nia", score: 800, achievedAt: "2026-03-06T10:00:00Z" },
    { player: "alba", score: 800, achievedAt: "2026-03-06T12:00:00+02:00" },
    { player: "Cyra", score: 800, achievedAt: "2026-03-06T05:00:00-05:00" },
    { player: "Bram", score: 800, achievedAt: "2026-03-06T10:00:00.000Z" }
  ]);
  assert.deepEqual(players(leaderboard.standings()), ["alba", "Bram", "Cyra", "nia"]);
});

test("every submission order gives the same board", () => {
  const expected = ["juno", "Rio", "ana", "dax", "bea"];
  for (const order of permutations(DOC_EXAMPLE)) {
    assert.deepEqual(players(board(order).standings()), expected);
  }
});

test("a top list cut inside a tie uses the tie order", () => {
  const leaderboard = board(DOC_EXAMPLE);
  assert.deepEqual(players(leaderboard.top(2)), ["juno", "Rio"]);
  assert.deepEqual(players(leaderboard.top(3)), ["juno", "Rio", "ana"]);
  assert.equal(leaderboard.positionOf("DAX").position, 4);
});

test("the merged board orders ties the same way for any board order", () => {
  const regional = (region) => board(DOC_EXAMPLE.filter((entry) => entry.region === region));
  const expected = ["juno", "Rio", "ana", "dax", "bea"];
  const boards = [regional("eu"), regional("na"), regional("apac")];
  for (const order of permutations(boards)) {
    assert.deepEqual(players(mergeBoards(order)), expected);
  }
});

test("the rendered table lists ties in the documented order", () => {
  const lines = renderStandings(board(DOC_EXAMPLE).standings(), { title: "Season s9" }).split("\n");
  assert.deepEqual(
    lines.slice(2).map((line) => line.split(/\s+/)[1]),
    ["juno", "Rio", "ana", "dax", "bea"]
  );
});
