# Sales report

`buildSalesReport(sales, { locale, period, currency })` returns the quarterly sales report as plain text. Finance sends the text by email to the regional managers.

## Input

- Each sale has `region`, `date` (`YYYY-MM-DD`), `units`, `revenueCents`, and `costCents`.
- `period` has `name`, `from`, and `to`. Both dates are inclusive.
- `currency` is an ISO 4217 code. The default is `EUR`.

## Content

1. The title line, then the period line, then an empty line.
2. One row for each region with sales in the period. The rows go from the highest revenue to the lowest. Equal revenue sorts by region name.
3. A total row.

Each row shows the units, the revenue, and the margin. The margin is `(revenue - cost) / revenue`, with one decimal. A region without revenue has a margin of zero.

All numbers, amounts, percentages, and dates follow the locale table of the report.

## Snapshots

`test/__snapshots__/` holds the approved report text for each locale. Finance approves each snapshot. Do not regenerate a snapshot to make a test pass.

## Quarters

`quarterPeriod(year, quarter, locale)` builds the period of a calendar quarter. The `labels.quarter` pattern of the locale gives the name. `quarterOf(date)` returns the quarter of a date.

## Rounding

Numbers round to the requested decimals with `toFixed`. A value that rounds to zero prints without a minus sign.
