# Warehouse records

The network has at most 12 warehouses. `loadWarehouses(records)` checks and freezes the records.

| Field | Type | Meaning |
|---|---|---|
| `id` | string | `W` and two digits, for example `W07`. Unique in the network. |
| `name` | string | Display name. Defaults to the identifier. |
| `location` | `{ x, y }` | Integer grid position in kilometers. |
| `active` | boolean | Defaults to `true`. An inactive warehouse ships nothing. |
| `maxUnitsPerOrder` | integer or `null` | The most units that the warehouse ships for one order. `null` means no cap. |
| `stock` | object | Units on hand for each SKU. A missing SKU means 0 units. |

## Distance

The distance from a warehouse to a destination is the grid distance in kilometers: `|x1 - x2| + |y1 - y2|`. All distances are integers.

## Available quantity

The available quantity of a warehouse for an order is:

- 0 when the warehouse is not active.
- Otherwise, its stock of the SKU, limited by `maxUnitsPerOrder` when the cap is not `null`.

`availableFor(warehouse, sku)` returns this value.

## Identifiers

Identifiers always have the same length. Compare them as strings: `W02` is lower than `W10`.
