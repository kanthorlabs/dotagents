# Order store API

The order store keeps the orders of one shop in one file. The format of the file is in `docs/FORMAT-v1.md` and `docs/FORMAT-v2.md`.

## Functions

| Function | Behavior |
|---|---|
| `loadOrders(path)` | Returns all orders in file order. A missing file holds no orders. |
| `findOrder(path, id)` | Returns the order with the identifier, or `null`. |
| `appendOrder(path, order)` | Checks the order with `normalizeOrder` and adds it at the end of the file. An order identifier that is already in the file is an error. |
| `queryOrders(path, filter)` | Returns the orders that match all given filter fields: `customer`, `status`, `from` (inclusive), and `to` (exclusive). |
| `customerSummaries(path)` | Returns one summary for each customer, with the highest paid total first. |
| `topSkus(path, limit)` | Returns the SKUs with the most units in orders that are not cancelled. |
| `computeStats(path)` and `runStats(path)` | The stats command. `runStats` returns the report text. |

## Errors

- `OrderError`: an order that breaks the rules of `normalizeOrder`.
- `StoreError`: a store file that the store cannot read, or a duplicate order identifier.

## Money

The store keeps money in integer cents. `formatCents` formats cents as a decimal with two digits after the point.
