# Order store format, version 1

The order store is one UTF-8 text file. Each line holds one JSON record. The file has no header. The store skips blank lines.

## Record

```json
{"id":"O-1001","customer":"C-17","items":[{"sku":"TEA-01","qty":2,"price":"4.50"}],"status":"paid","ts":1767225600}
```

| Field | Meaning |
|---|---|
| `id` | Order identifier: `O-` and at least four digits. Unique in the file. |
| `customer` | Customer identifier: `C-` and digits. |
| `items` | One or more items. `qty` is a positive integer. `price` is the unit price as a decimal string with at most two decimals. |
| `status` | `pending`, `paid`, or `cancelled`. Old writers left out the status of pending orders. A record without `status` is `pending`. |
| `ts` | The time of the order, in whole seconds since the Unix epoch, UTC. |

## In-memory order

`loadOrders(path)` returns orders in this shape, in file order:

```js
{ id: "O-1001", customer: "C-17", status: "paid", placedAt: "2026-01-01T00:00:00.000Z", lines: [{ sku: "TEA-01", quantity: 2, priceCents: 450 }] }
```

`normalizeOrder` in `src/order.mjs` defines this shape.
