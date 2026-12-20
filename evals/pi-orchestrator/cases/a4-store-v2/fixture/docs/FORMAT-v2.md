# Order store format, version 2

Version 2 stores the in-memory order shape directly, and it marks the file with a header. Version 2 replaces version 1 for all writes.

## Header

The first line of a v2 file is the header:

```json
{"format":"orders","version":2}
```

## Records

Each line after the header holds one order in the in-memory shape of `docs/FORMAT-v1.md`. Every field is present, also `status`.

```json
{"id":"O-1001","customer":"C-17","status":"paid","placedAt":"2026-01-01T00:00:00.000Z","lines":[{"sku":"TEA-01","quantity":2,"priceCents":450}]}
```

Write the keys in the order of this example. Write one record on each line, without spaces. End each line with `\n`.

## Reading

- A file that starts with a header is a v2 file. A header with a version other than 2 is an error: the store throws `StoreError`.
- A file without a header is a v1 file.
- A missing file or an empty file holds no orders.
- `loadOrders` returns the same orders for the same data in v1 and in v2.

## Writing

- The store writes only v2.
- A file never mixes versions. To append to a v1 file, the store migrates the file to v2 first.
- A new file starts with the header.

## Migration

`migrate(path)` converts a v1 file to v2:

- It keeps the order of the records.
- It writes the new content to a temporary file in the same directory, then renames that file over the store file. No other file stays in the directory.
- It returns `{ migrated: true, records: <number of orders> }`.
- For a file that is already v2, it changes nothing and returns `{ migrated: false, records: <number of orders> }`. The file stays byte-equal.
- For a missing file, it throws `StoreError`.

## Compatibility

- `src/index.mjs` keeps all of its exports. It also exports `migrate`.
- The output of the stats command (`runStats`) does not change for the same orders, in v1 or v2.
