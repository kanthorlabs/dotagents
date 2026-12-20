# Reports

A report is plain text with columns of a fixed width.
Partners read some reports with scripts that cut each line at fixed positions. The text of a report is a contract.

## Renderer

`renderTable(columns, rows, options)` in `src/render/table.mjs` builds a table.

- A column has a `key` and a `title`. It can have `align` (`left` or `right`), `max` and `format`.
- `format` converts a value to text. A value longer than `max` is cut and ends with `~`.
- The options are `gap`, `rule` and `emptyText`.
- A report that uses the renderer takes it as the `render` option. The default is `renderTable`.

## Reports

| Report | Function | Content |
|---|---|---|
| low stock | `lowStockReport(levels, { threshold })` | Each SKU with a total below the threshold, with its warehouses. |
| adjustments | `adjustmentsReport(adjustments)` | Each manual stock change with its sign and reason, and the net change. |
| valuation | `valuationReport(items)` | The stock value of each SKU, highest value first, and the total. |
| reconcile | `reconcileReport(rows, { limit })` | Each counted SKU in SKU order with the expected quantity, the counted quantity, the delta and a note. A totals line follows. `limit` sets the maximum number of rows. |

## Reconcile rows

`diffCounts(db, counts)` makes the rows of the reconcile report: `{ sku, name, expected, counted, delta, note }`.
`delta` is the counted quantity minus the expected quantity.
A count without a note gets a note from `classify`.

## Sample data

`data/counts-sample.json` holds the counts of 1 stock count day in the format that the counting team sends.
`data/prices-export.jsonl` holds an export of the `price_list` table.
