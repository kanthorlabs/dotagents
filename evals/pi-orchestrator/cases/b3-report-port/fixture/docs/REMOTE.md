# Remote catalog

The vendor runs the item catalog. The service reaches it through an injected `remote` object.
`src/db/remote.mjs` simulates the vendor service for tests and for local runs.
The vendor owns the behavior of the catalog. The service adapts to it.

## Items

An item has an `id`, a `name`, a `unit` and a `status`. The status is `active` or `discontinued`.
The vendor sometimes merges 2 items. The old id then points to the item that replaced it.

## Calls

- `get(id)` returns the item, or `null` when the catalog does not know the id. For an id that was merged, it returns the item that replaced it.
- `getMany(ids)` is the batch endpoint. It accepts at most 100 ids for each call.
- Each call is 1 request. `remote.counters.requests` counts the requests.
- Each call is asynchronous.

## Sample data

`data/catalog-sample.json` holds a part of the catalog in the format of the vendor.
