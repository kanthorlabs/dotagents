# Changelog

## Next

- Store format v3: segments and a manifest. `STORE.md` defines the format.

## 2.3

- `forget` deletes a finished job from the store.
- The scheduler can compact the store on a tick count.

## 2.2

- Jobs have a priority. Older jobs have no priority.
- The dead-letter list records the time of death.

## 2.1

- `lease` returns a lease object with a token and an expiry.
- `heartbeat` extends a lease.

## 2.0

- Store format v2: a snapshot and a journal. The store still opens v1 directories.
- Compaction. A `.tmp` file in a store directory is the rest of a compaction that stopped. It is not part of the store.

## 1.3

- A deleted job leaves a tombstone line of the form `~<id>` in `jobs.log`. A later line with the same `id` adds the job again.

## 1.0

- Store format v1: the file `jobs.log`.
