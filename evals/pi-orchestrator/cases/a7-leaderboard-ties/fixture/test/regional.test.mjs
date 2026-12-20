import assert from "node:assert/strict";
import test from "node:test";
import { createLeaderboard } from "../src/board/leaderboard.mjs";
import { movement, movementLine } from "../src/board/movement.mjs";
import { mergeBoards, regionShares } from "../src/board/regional.mjs";
import { defineSeason } from "../src/board/season.mjs";
import { renderStandings } from "../src/format/table.mjs";

const season = defineSeason({ id: "s7", startsAt: "2026-03-01T00:00:00Z", endsAt: "2026-04-01T00:00:00Z" });

function regionBoard(region, entries) {
  const board = createLeaderboard({ season });
  entries.forEach(([player, score, achievedAt]) => board.submit({ player, score, achievedAt, region }));
  return board;
}

test("the merged board keeps the best entry of each player", () => {
  const eu = regionBoard("eu", [["lina", 700, "2026-03-02T10:00:00+01:00"], ["omar", 400, "2026-03-02T11:00:00+01:00"]]);
  const na = regionBoard("na", [["Lina", 650, "2026-03-03T10:00:00-05:00"], ["tess", 800, "2026-03-03T11:00:00-05:00"]]);
  const merged = mergeBoards([eu, na]);
  assert.deepEqual(
    merged.map((row) => [row.position, row.player, row.score, row.region]),
    [[1, "tess", 800, "na"], [2, "lina", 700, "eu"], [3, "omar", 400, "eu"]]
  );
  assert.deepEqual(regionShares(merged).map((share) => share.region), ["eu", "na"]);
});

test("boards of different seasons do not merge", () => {
  const other = createLeaderboard({
    season: defineSeason({ id: "s8", startsAt: "2026-04-01T00:00:00Z", endsAt: "2026-05-01T00:00:00Z" })
  });
  assert.throws(() => mergeBoards([regionBoard("eu", []), other]), RangeError);
});

test("movement compares positions", () => {
  const before = regionBoard("eu", [["lina", 700, "2026-03-02T10:00:00Z"], ["omar", 400, "2026-03-02T11:00:00Z"]]);
  const after = regionBoard("eu", [["omar", 900, "2026-03-09T10:00:00Z"], ["lina", 700, "2026-03-02T10:00:00Z"], ["pia", 100, "2026-03-09T12:00:00Z"]]);
  const lines = movement(before.standings(), after.standings()).map(movementLine);
  assert.deepEqual(lines, ["1. omar (+1)", "2. lina (-1)", "3. pia (new)"]);
});

test("the table prints rank, player, score, and region", () => {
  const board = regionBoard("apac", [["sora", 12500, "2026-03-02T10:00:00+09:00"], ["ren", 900, "2026-03-02T11:00:00+09:00"]]);
  assert.equal(
    renderStandings(board.standings(), { title: "APAC" }),
    "APAC\n#  Player   Score  Region\n1  sora    12,500  APAC\n2  ren        900  APAC"
  );
});
