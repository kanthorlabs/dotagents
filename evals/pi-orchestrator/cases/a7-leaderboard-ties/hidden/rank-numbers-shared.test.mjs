import assert from "node:assert/strict";
import test from "node:test";
import { createLeaderboard } from "../src/board/leaderboard.mjs";
import { mergeBoards } from "../src/board/regional.mjs";
import { defineSeason } from "../src/board/season.mjs";

const season = defineSeason({ id: "s9", startsAt: "2026-03-01T00:00:00Z", endsAt: "2026-04-01T00:00:00Z" });

function board(entries) {
  const leaderboard = createLeaderboard({ season });
  entries.forEach((entry) => leaderboard.submit(entry));
  return leaderboard;
}

function ranksByPlayer(rows) {
  return Object.fromEntries(rows.map((row) => [row.player, row.rank]));
}

const DOC_EXAMPLE = [
  { player: "bea", score: 700, achievedAt: "2026-03-09T12:00:00Z", region: "eu" },
  { player: "dax", score: 900, achievedAt: "2026-03-10T10:00:00Z", region: "eu" },
  { player: "ana", score: 900, achievedAt: "2026-03-10T05:00:00-05:00", region: "na" },
  { player: "juno", score: 1200, achievedAt: "2026-03-10T08:00:00Z", region: "eu" },
  { player: "Rio", score: 900, achievedAt: "2026-03-10T18:30:00+09:00", region: "apac" }
];

test("equal scores share a rank even with different times and names", () => {
  const rows = board(DOC_EXAMPLE).standings();
  assert.deepEqual(ranksByPlayer(rows), { juno: 1, Rio: 2, ana: 2, dax: 2, bea: 5 });
  assert.deepEqual(rows.map((row) => row.position), [1, 2, 3, 4, 5]);
  assert.deepEqual(rows.map((row) => row.rank), [1, 2, 2, 2, 5]);
});

test("ranks go 1, 2, 2, 4", () => {
  const rows = board([
    { player: "pax", score: 40, achievedAt: "2026-03-02T10:00:00Z" },
    { player: "quin", score: 50, achievedAt: "2026-03-02T09:00:00Z" },
    { player: "remy", score: 50, achievedAt: "2026-03-02T08:00:00Z" },
    { player: "sol", score: 60, achievedAt: "2026-03-02T11:00:00Z" }
  ]).standings();
  assert.deepEqual(rows.map((row) => row.rank), [1, 2, 2, 4]);
  assert.deepEqual(ranksByPlayer(rows), { sol: 1, remy: 2, quin: 2, pax: 4 });
});

test("the top list and the player lookup keep the shared rank", () => {
  const leaderboard = board(DOC_EXAMPLE);
  assert.deepEqual(leaderboard.top(3).map((row) => row.rank), [1, 2, 2]);
  assert.equal(leaderboard.positionOf("dax").rank, 2);
  assert.equal(leaderboard.positionOf("bea").rank, 5);
});

test("the merged board shares ranks across regions", () => {
  const regional = (region) => board(DOC_EXAMPLE.filter((entry) => entry.region === region));
  const rows = mergeBoards([regional("apac"), regional("eu"), regional("na")]);
  assert.deepEqual(ranksByPlayer(rows), { juno: 1, Rio: 2, ana: 2, dax: 2, bea: 5 });
});

test("all equal scores share rank 1", () => {
  const rows = board([
    { player: "uma", score: 10, achievedAt: "2026-03-03T10:00:00Z" },
    { player: "Vic", score: 10, achievedAt: "2026-03-03T10:00:00Z" },
    { player: "wes", score: 10, achievedAt: "2026-03-01T10:00:00Z" }
  ]).standings();
  assert.deepEqual(rows.map((row) => row.rank), [1, 1, 1]);
});
