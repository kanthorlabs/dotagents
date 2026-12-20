# Ranking rules

The arcade publishes one leaderboard for each season and one merged leaderboard over all regions. The rules below apply to both. Player support answers disputes with these rules, so the boards must follow them exactly.

## Entries

- A player name has 3 to 20 characters: ASCII letters, digits, `_`, and `-`.
- Player names are unique without regard to case. `Mika` and `mika` are the same player.
- `score` is an integer from 0 to 10,000,000.
- `achievedAt` is an ISO 8601 timestamp with an offset. Each regional game server sends its local offset, for example `2026-03-01T19:00:00+09:00` from the APAC servers and `2026-03-01T05:00:00-05:00` from the NA servers.
- A season accepts an entry from its start instant up to, but not including, its end instant.

## Best entry

A player appears once on a board, with the best entry:

1. The higher score wins.
2. For equal scores, the entry with the earlier `achievedAt` instant wins.

## Order

The board lists the players in this order:

1. Higher score first.
2. For equal scores, the earlier `achievedAt` instant first. The player who reached the score first keeps the higher place.
3. For equal scores at the same instant, the player name in alphabetical order, without regard to case.

The order never depends on the order of submissions or on the region of a server.

## Example

Five entries reach the board of season `s7`:

| Player | Score | achievedAt | Region |
|---|---:|---|---|
| `juno` | 1200 | `2026-03-10T08:00:00Z` | eu |
| `Rio` | 900 | `2026-03-10T18:30:00+09:00` | apac |
| `dax` | 900 | `2026-03-10T10:00:00Z` | eu |
| `ana` | 900 | `2026-03-10T05:00:00-05:00` | na |
| `bea` | 700 | `2026-03-09T12:00:00Z` | eu |

The board:

| position | rank | Player | Why |
|---:|---:|---|---|
| 1 | 1 | `juno` | Highest score. |
| 2 | 2 | `Rio` | 18:30 at `+09:00` is 09:30 UTC, the earliest of the 900 entries. |
| 3 | 2 | `ana` | 05:00 at `-05:00` is 10:00 UTC, the same instant as `dax`. `ana` comes before `dax` by name. |
| 4 | 2 | `dax` | |
| 5 | 5 | `bea` | |

## Rank numbers

- `position` is the place on the board: 1, 2, 3, and so on.
- `rank` depends on the score only. Players with the same score share the rank of the first of them. The next score gets its position as its rank, so ranks go 1, 2, 2, 4.
- The rendered table marks a shared rank with `=`, for example `=2`.

## Top lists

`top(n)` returns the first `n` rows of the board in the order above. A tie at the cut does not extend the list.

## Bans

A banned player leaves the board at once. Later entries of a banned player are ignored.

## Movement

`movement(previous, current)` compares two boards of the same season, for example the board of last Monday and the board of today.

- The change uses `position`, not `rank`.
- A player who was not on the previous board has the change `new`.
- A player who left the board has the change `dropped`. These rows come last, in their previous order.

## Rendered table

`renderStandings(standings)` prints a title line, a header line, and one line for each row. Scores use `en-US` digit groups. The region prints in uppercase.

## Disputes

Player support gets a dispute when two players see a different order on two screens. Each screen must show the same board for the same entries. A board that changes with the submission order or with the server region is a defect.
