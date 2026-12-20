# Table moves

A table move replaces an old table with a new table while the service runs.
Each move has a phase number in the config: `config.<name>Move.phase`.
An operator raises the phase by 1 step at a time.
The operator can raise the phase between 2 calls, so the code reads the phase on each call.

## Phases

| Phase | Writes | Reads |
|---|---|---|
| 0 | the old table only | the old table |
| 1 | the old table, then the new table | the old table |
| 2 | as phase 1; the operator runs the backfill | the old table |
| 3 | the old table, then the new table | the new table |
| 4 | the new table only | the new table |

- From phase 0 to phase 3, the old table is correct after each write. Deployed readers of the old table run until phase 4.
- In phase 0, no code writes the new table.
- In phase 4, no code reads or writes the old table.
- The operator raises the phase to 3 only after the backfill reports `done`.
- The public functions return the same results in each phase.

## Backfill

- Each move exports `backfill<Target>(db, { exportPath, batchSize })`. `<Target>` is the name of the new table. `src/index.mjs` exports the backfill of each move.
- The export file is a JSON Lines copy of the old table. The operator makes it at the start of phase 1. One line holds 1 row of the old table.
- One call copies 1 batch. It reads at most `batchSize` lines of the export file, and it continues after the last line of the call before it.
- The backfill keeps its cursor in the `meta` table of the database.
- A call returns `{ done, copied }`. `copied` is the number of rows that the call wrote to the new table. `done` is true when no line is left.
- A call after `done` copies nothing.
- The backfill reads the export file through `db.files`. It never reads the live old table.
- The backfill never replaces or restores data that a write of phase 1 or later changed or removed.
- When `done` is true, the new table equals the old table.

## Moves

| Move | Old table | New table | Config | State |
|---|---|---|---|---|
| prices | `price_list` | `prices` | `priceMove` | finished, phase 4 |
| stock | `levels` | `stock` | `stockMove` | planned, phase 0 |

`data/levels-export.jsonl` is the export file of the stock move.
