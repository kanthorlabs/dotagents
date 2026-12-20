# Pricing

The project has 2 price functions.

- `estimate(order)` gives a fast price for the shop page. It has flat shipping and no coupons.
- `quote(order)` gives the binding price. An invoice uses the quote.

## Order

| Field | Meaning |
|---|---|
| `region` | `US`, `DE`, `GB`, `NO` or `JP`. |
| `currency` | `USD`, `EUR`, `NOK` or `JPY`. |
| `lines` | 1 to 20 lines. A line has `sku`, `quantity` (0 to 500) and `unitPrice` (0 to 1,000,000). |
| `coupons` | At most 2 different coupon codes. The field is optional. |
| `shipping` | `method` (`pickup`, `standard` or `express`) and `weightGrams` (0 to 50,000). |

An order that breaks one of these limits is not valid, and both functions reject it.

## Amounts

- Each amount is an integer in hundredths of the currency unit.
- A currency without minor units shows whole units to the customer.

## Price rules

- Volume: a line gets a discount of 5% from 10 units, 10% from 50 units and 15% from 200 units.
- Shipping: the price depends on the method and on the weight. A pickup is free.
- Free shipping: an order ships free when its goods amount reaches the threshold of its currency.
- Heavy parcel: an express parcel above 20 kg pays a surcharge.
- Coupons: a coupon takes a percentage or a fixed amount. With 2 coupons, each coupon reduces the amount that remains.
- Tax: the region sets the tax rate.
- Floor: a total is never negative.

## Result of a quote

| Field | Meaning |
|---|---|
| `currency` | The currency of the order. |
| `lines` | The priced lines, each with `number`, `sku`, `quantity` and `amount`. |
| `subtotal` | The goods amount. |
| `shipping`, `tax`, `discount` | The parts of the price. |
| `total` | The amount to pay. |
| `rules` | The names of the price rules that applied. |

## Rule engine

- `src/pricing/rules/engine.mjs` holds the pipelines.
- A rule has a `name`, an `order` number, an optional `when(state)` and an `apply(state)`.
- The engine runs the rules of a pipeline in ascending `order`. Rules with the same `order` run in the sequence of their registration.
