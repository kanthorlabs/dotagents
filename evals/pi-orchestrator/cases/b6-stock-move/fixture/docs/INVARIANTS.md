# Invariants

These rules hold after each call of a public function.

## Tables

The database holds a fixed set of tables. `src/db/memory.mjs` lists them.
Each table counts its reads and its writes in `counters`.
A row that a table returns is a copy. A change to the copy does not change the table.

### `levels`

- The table holds 1 row for each SKU: `{ sku, total, byWarehouse }`.
- `byWarehouse` maps a warehouse code to a quantity.
- A quantity is an integer of at least 0.
- `total` equals the sum of the quantities in `byWarehouse`.
- A warehouse with the quantity 0 stays in `byWarehouse`. A warehouse that was removed does not.
- A row without a warehouse does not exist. The removal of the last warehouse removes the row.

### `stock`

- The table holds 1 row for each SKU and warehouse: `{ sku, warehouse, quantity }`. The key is `<sku>/<warehouse>`.
- The rows of a SKU hold the same warehouses and quantities as `byWarehouse` in the `levels` row of that SKU.
- A SKU without a row has no level. The total of a SKU is the sum of its rows.
- No code uses this table before the stock move starts.

### `price_list` and `prices`

- `price_list` holds 1 row for each SKU: `{ sku, price }`. `price` is decimal text with 2 fraction digits.
- `prices` holds 1 row for each SKU: `{ sku, cents }`. `cents` is an integer of at least 0.
- A price is never removed.

### `meta`

- The table holds 1 row for each key: `{ key, value }`.
- A cursor of a sync or of a table move lives in this table.

## Stock functions

- `getLevel` returns `{ sku, total, byWarehouse }`, or `null` for a SKU without a level.
- `listLow` returns `{ sku, total }` for each SKU with a total below the threshold, in SKU order.
- `removeWarehouse` and `removeSku` return `true` when they removed a level, and `false` when no level was there.
- `setLevel` rejects a quantity that is not an integer of at least 0 with a `RangeError`, and changes nothing.

## Deployed readers

- `src/compat/` holds readers that run in deployed services of other teams.
- A deployed reader opens the tables directly. It does not call the stock functions.
- A deployed reader stops with an error when a row breaks a table rule.
