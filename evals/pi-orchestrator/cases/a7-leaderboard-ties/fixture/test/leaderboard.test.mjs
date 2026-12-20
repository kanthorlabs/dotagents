import assert from "node:assert/strict";
import test from "node:test";
import { createLeaderboard } from "../src/board/leaderboard.mjs";
import { defineSeason, SeasonError } from "../src/board/season.mjs";
import { EntryError } from "../src/model/entry.mjs";

const season = defineSeason({ id: "s7", startsAt: "2026-03-01T00:00:00Z", endsAt: "2026-04-01T00:00:00Z" });

function board(entries) {
  const leaderboard = createLeaderboard({ season });
  entries.forEach((entry) => leaderboard.submit(entry));
  return leaderboard;
}

test("higher scores come first", () => {
  const leaderboard = board([
    { player: "nova", score: 300, achievedAt: "2026-03-02T10:00:00Z" },
    { player: "zed", score: 900, achievedAt: "2026-03-03T10:00:00Z" },
    { player: "ray", score: 600, achievedAt: "2026-03-04T10:00:00Z" }
  ]);
  assert.deepEqual(leaderboard.standings().map((row) => row.player), ["zed", "ray", "nova"]);
});

test("equal scores keep the documented tie order", () => {
  const leaderboard = board([
    { player: "bob", score: 900, achievedAt: "2026-03-05T10:05:00Z" },
    { player: "alice", score: 900, achievedAt: "2026-03-05T10:00:00Z" },
    { player: "carol", score: 1000, achievedAt: "2026-03-05T09:00:00Z" }
  ]);
  assert.deepEqual(leaderboard.standings().map((row) => row.player), ["carol", "alice", "bob"]);
});

test("a player keeps only the best entry", () => {
  const leaderboard = board([
    { player: "kai", score: 500, achievedAt: "2026-03-02T10:00:00Z" },
    { player: "KAI", score: 700, achievedAt: "2026-03-03T10:00:00Z" },
    { player: "kai", score: 650, achievedAt: "2026-03-04T10:00:00Z" }
  ]);
  assert.equal(leaderboard.standings().length, 1);
  assert.equal(leaderboard.positionOf("Kai").score, 700);
});

test("invalid and out-of-season entries are rejected", () => {
  const leaderboard = createLeaderboard({ season });
  assert.throws(() => leaderboard.submit({ player: "x", score: 1, achievedAt: "2026-03-02T10:00:00Z" }), EntryError);
  assert.throws(() => leaderboard.submit({ player: "kai", score: 1, achievedAt: "2026-03-02 10:00" }), EntryError);
  assert.throws(() => leaderboard.submit({ player: "kai", score: 1, achievedAt: "2026-04-01T00:00:00Z" }), SeasonError);
});

test("a banned player leaves the board", () => {
  const leaderboard = board([
    { player: "kai", score: 500, achievedAt: "2026-03-02T10:00:00Z" },
    { player: "moss", score: 400, achievedAt: "2026-03-02T11:00:00Z" }
  ]);
  leaderboard.ban("KAI");
  leaderboard.submit({ player: "kai", score: 900, achievedAt: "2026-03-03T10:00:00Z" });
  assert.deepEqual(leaderboard.standings().map((row) => row.player), ["moss"]);
});
