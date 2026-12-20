# Billing rules

## Amounts

- The API accepts unit prices as decimal strings with at most two decimals, for example `"19.99"`.
- Billing stores amounts as integer cents. The API returns amounts as decimal strings with two decimals.
- A line amount is the unit price times the quantity. The invoice `gross` is the sum of the line amounts.

## Contracts

Each customer has one contract with a discount percent, a tax percent, and a currency.
The contract importer reads one row per customer: `customer;discount;tax;currency`.

- The discount applies to every line of the invoice.
- The tax applies to the discounted amount.
- A percent can have decimals, for example `12.5`.

### Credit hold

The finance team puts a customer on credit hold with a negative discount in the contract export.
A negative discount means "no discount". It is never a surcharge.
Billing therefore clamps the discount to zero when it reads the contract.
Surcharges go through a separate process and never through the discount.

## Rounding

Billing keeps exact decimal values through every step of a calculation.
It rounds once, half-up to whole cents, at the final amount of an invoice or of a refund.
Billing never rounds a line discount, a subtotal, or a tax amount on its own.

Example: two lines of 10.05 with 10% discount and no tax.
The exact total is 18.09, so the invoice total is 18.09.

## Refunds

A refund credits the returned units of one invoice.
The refund amount is the value that the customer paid for those units: the line amounts, less the invoice discount, plus the invoice tax.
Refunds use the same rounding rule as invoices.
A customer cannot return more units of a SKU than the invoice contains, over all refunds of that invoice.
