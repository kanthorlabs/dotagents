# Allocation rules, version 2

An order asks for `quantity` units of one `sku` for one `destination`. Allocation selects the warehouses that ship the units.

Version 1 shipped each order from one warehouse. Version 2 can split an order across several warehouses. Version 2 replaces version 1.

## Choice of warehouses

A set of warehouses can fill an order when the available quantities of its warehouses add up to at least the order quantity. See `docs/WAREHOUSES.md` for the available quantity.

Of all the sets that can fill the order, choose one set by these rules. Apply the rules in this order:

1. The set has the fewest warehouses.
2. The set has the lowest total distance. The total distance is the sum of the distances from each warehouse of the set to the destination.
3. The set has the lowest identifiers. Sort the identifiers of each set in ascending order. Compare the two lists position by position. The first position that differs decides: the set with the lower identifier at that position wins.

These rules always give exactly one set.

## Quantities

Take units from the warehouses of the chosen set in ascending distance. On equal distance, take them in ascending identifier. Take the full available quantity from each warehouse until the order is complete. The last warehouse ships only the remainder.

Each warehouse of the chosen set ships at least one unit.

## Result

`allocate(order, warehouses)` returns:

```js
{ orderId: "O-1", status: "allocated", shipments: [{ warehouseId: "W03", quantity: 10, distance: 9 }] }
```

The shipments are in the order of the quantities step. `distance` is the distance of that warehouse to the destination.

An order is unfillable when no set can fill it. Then the result is:

```js
{ orderId: "O-1", status: "unfillable", shipments: [] }
```

An unfillable order ships nothing. Allocation never ships part of an order.

## Batches

`allocateAll(orders, warehouses)` allocates the orders one at a time, in the given order. The shipments of an order reduce the stock before the next order. An unfillable order does not change the stock. The function does not change its arguments. It returns `{ results, stock }`. `stock` maps each warehouse identifier to the remaining stock of each SKU.

## Examples

All examples use SKU `BOLT` and the destination `{ x: 0, y: 0 }`.

### Example 1: fewest warehouses first

Order `O-1` asks for 10 units.

| Warehouse | Location | Stock |
|---|---|---|
| W01 | (1, 0) | 4 |
| W02 | (0, 2) | 4 |
| W03 | (5, 4) | 12 |

Result: W03 ships 10 units at distance 9. W01 and W02 are nearer, but one warehouse is better than three.

### Example 2: lowest total distance

Order `O-2` asks for 9 units.

| Warehouse | Location | Stock |
|---|---|---|
| W01 | (2, 0) | 5 |
| W02 | (0, 3) | 5 |
| W03 | (1, 1) | 4 |
| W04 | (6, 0) | 8 |

No single warehouse can fill the order. The pair W01 and W03 has the lowest total distance, 4. Result: W01 ships 5 units at distance 2, then W03 ships 4 units at distance 2.

### Example 3: lowest identifiers

Order `O-3` asks for 6 units.

| Warehouse | Location | Stock |
|---|---|---|
| W07 | (1, 2) | 3 |
| W05 | (2, 1) | 3 |
| W02 | (0, 3) | 3 |
| W01 | (3, 0) | 3 |

Every pair has total distance 6. Result: W01 ships 3 units, then W02 ships 3 units.

### Example 4: caps and inactive warehouses

Order `O-4` asks for 8 units.

| Warehouse | Location | Stock | Cap | Active |
|---|---|---|---|---|
| W01 | (1, 1) | 20 | 5 | yes |
| W02 | (4, 4) | 8 | none | yes |
| W03 | (0, 1) | 30 | none | no |

W03 is inactive. W01 can ship only 5 units. Result: W02 ships 8 units at distance 8.

### Example 5: unfillable

Order `O-5` asks for 40 units from the warehouses of example 4. The available total is 13. Result: unfillable.
