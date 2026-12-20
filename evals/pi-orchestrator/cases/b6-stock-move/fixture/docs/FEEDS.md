# Order feed

The warehouse system reads the order feed. `buildFeed(orders, { remote })` returns the rows of the feed.
`renderFeed(rows)` returns the feed text.

## Input

- An order has an `id` and a list of `lines`.
- A line has a number `no`, an `itemId` and a `quantity`.
- Line numbers increase in an order. A quantity is an integer of at least 1.
- An order set that breaks these rules is rejected.

## Rows

- The feed has 1 row for each order line. The rows follow the order of the orders, and then the order of the lines.
- An item id that occurs in several lines gives 1 row for each line.
- A row holds `order`, `line`, `id`, `name`, `unit`, `quantity` and `status`.
- `name`, `unit` and `status` come from the catalog item.
- `id` is the item id of the order line, also when the catalog merged that id into another item.
- A line with an id that the catalog does not know gives a row with the status `unknown`, an empty `name` and an empty `unit`. The row stays at the position of its line.

## Text

- One text line for each row, with the fields in the order above and the separator `|`.
- The last line is a trailer: `#|rows=<count>|units=<sum of the quantities>`.
