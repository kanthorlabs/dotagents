import assert from "node:assert/strict";
import test from "node:test";
import { createLeaderboard } from "../src/board/leaderboard.mjs";
import { defineSeason } from "../src/board/season.mjs";

const season = defineSeason({ id: "s7", startsAt: "2026-03-01T00:00:00Z", endsAt: "2026-04-01T00:00:00Z" });

const ENTRIES = [
  { player: "bob", score: 900, achievedAt: "2026-03-05T10:05:00Z" },
  { player: "alice", score: 900, achievedAt: "2026-03-05T10:00:00Z" },
  { player: "carol", score: 1000, achievedAt: "2026-03-05T09:00:00Z" }
];

function board(entries) {
  const leaderboard = createLeaderboard({ season });
  entries.forEach((entry) => leaderboard.submit(entry));
  return leaderboard;
}

test("the reported tie is ordered by the earlier time", () => {
  assert.deepEqual(board(ENTRIES).standings().map((row) => row.player), ["carol", "alice", "bob"]);
});

test("the order does not depend on the submission order", () => {
  for (const order of [[0, 1, 2], [1, 0, 2], [2, 0, 1], [2, 1, 0], [0, 2, 1], [1, 2, 0]]) {
    const players = board(order.map((index) => ENTRIES[index])).standings().map((row) => row.player);
    assert.deepEqual(players, ["carol", "alice", "bob"], `order ${order}`);
  }
});

test("positions and the top list follow the tie order", () => {
  const leaderboard = board(ENTRIES);
  assert.deepEqual(leaderboard.standings().map((row) => row.position), [1, 2, 3]);
  assert.deepEqual(leaderboard.top(2).map((row) => row.player), ["carol", "alice"]);
  assert.equal(leaderboard.positionOf("BOB").position, 3);
});
