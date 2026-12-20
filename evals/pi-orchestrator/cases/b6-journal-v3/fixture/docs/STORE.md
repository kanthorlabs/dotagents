# Store

The store keeps the jobs of a queue in one directory. `open(dir, io)` in `src/store/index.mjs` loads a directory.

## The `io` object

The store reaches files only through the injected `io` object. Each call is atomic: it happens completely or not at all.

| Call | Behavior |
|---|---|
| `readFile(path)` | Returns the text of the file. Throws if the file does not exist. |
| `writeFile(path, text)` | Creates the file or replaces its content. |
| `appendFile(path, text)` | Adds the text to the end of the file. Creates the file if it does not exist. |
| `rename(from, to)` | Gives the file the new path and replaces a file at that path. Throws if `from` does not exist. |
| `unlink(path)` | Deletes the file. Throws if the file does not exist. |
| `readdir(dir)` | Returns the sorted names of the files in the directory. A directory that does not exist has no names. |

A path is the directory, a `/`, and the file name. `createMemoryIo` and `createDiskIo` build the 2 implementations.

## The store object

| Member | Behavior |
|---|---|
| `list()` | Returns a copy of each job. |
| `get(id)` | Returns a copy of the job, or `null`. |
| `put(job)` | Saves the job fields. A later `put` with the same `id` replaces the job. |
| `remove(id)` | Deletes the job. Returns `false` if the store does not hold it. |
| `compact()` | Writes the jobs in the shortest form of the write format. |
| `format()` | Returns the format number of the directory. |

## Format v1

A v1 store is the file `jobs.log`. Each line is the JSON of one job. A later line with the same `id` replaces the job.
A v1 job has no `priority`, `retryAt`, `lastError` or `diedAt`. The store loads such a job with priority 0 and with `null` for the other fields.

## Format v2

A v2 store has 2 files.

- `snapshot.json` holds `{ "format": 2, "jobs": [...] }` with the jobs in sequence order.
- `journal.jsonl` starts with the line `{"format":2}`. Each other line is `{"op":"put","job":{...}}` or `{"op":"del","id":"..."}`.

The store loads the snapshot and then applies the journal lines in order.
If a directory has `snapshot.json`, the store does not read `jobs.log`.

## Format v3

A v3 store has segment files and the file `MANIFEST`.

- A segment file has the name `seg-<number>.jsonl`. The number has 6 digits. Each line is `{"op":"put","job":{...}}` or `{"op":"del","id":"..."}`. A segment has no first line with a format.
- `MANIFEST` holds `{ "format": 3, "segments": [{ "name": "...", "sha256": "..." }] }`. `sha256` is the SHA-256 of the segment text in lower-case hexadecimal.

The store applies the segments in the order of the manifest, and the lines of each segment in order.
A `MANIFEST` is valid if it has this form and each segment that it lists exists with the listed SHA-256.
A directory with a valid `MANIFEST` is a v3 store. A file that the manifest does not list is garbage. Garbage is not part of the store.
A segment does not change after a manifest lists it.

## Write format

`open` of an empty directory gives a new store in the write format. The write format of this release is v2.
Format v3 is the next write format. This release does not read it and does not write it.
A write to a v1 store goes to `journal.jsonl`. The store then loads `jobs.log` and applies the journal.

## Compaction

Compaction writes the snapshot under a temporary name and renames it to `snapshot.json`.
It then resets the journal to its first line and deletes `jobs.log`.

## Migration

A migration moves a directory to a newer format. It keeps each job as `open` loads it.
A finished migration leaves no garbage in the directory.
