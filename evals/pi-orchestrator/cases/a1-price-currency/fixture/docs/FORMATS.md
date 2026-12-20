# Price exchange formats

The catalog reads and writes prices through the codec registry in `src/codec/registry.mjs`. Call `encode(format, prices)` and `decode(format, text)` with a format name from `listFormats()`.

## Price identity

A price is identified by its SKU, its region, and its currency. The catalog keeps one price for each identity. A lookup names the complete identity of a price.

## Fields

| Field | Type | Rule |
|---|---|---|
| `sku` | string | Three uppercase letters, a hyphen, four digits. Example: `GRD-0042`. |
| `region` | string | One of `north`, `south`, `east`, `west`. |
| `currency` | string | ISO 4217 code, three uppercase letters. Example: `EUR`. |
| `amount` | string | Decimal amount with exactly two decimals. Example: `12.50`. |
| `validFrom` | string | Calendar date `YYYY-MM-DD`. |

Inside the code, the amount is an integer number of cents (`amountCents`).

## JSON (`json`, import and export)

```json
{
  "version": 1,
  "prices": [
    { "sku": "GRD-0042", "region": "north", "currency": "EUR", "amount": "12.50", "validFrom": "2026-01-01" }
  ]
}
```

- The document has `version: 1`.
- Files that partners wrote before currency support have no `currency` field. Read such a record as `EUR`.

## CSV (`csv`, export only)

- The first line is the header.
- Column order: `sku`, `region`, `currency`, `amount`, `valid_from`.
- Each line ends with `\n`. The file ends with `\n`.
- A field that contains a comma, a double quote, or a line break is quoted. A double quote inside a quoted field is doubled.

Example:

```
sku,region,currency,amount,valid_from
GRD-0042,north,EUR,12.50,2026-01-01
```

## Cache

`createCatalog` puts a read-through cache in front of the store. The store notifies the cache when a price changes, and the cache drops that entry. The cache never returns a price for a different identity.

## Catalog operations

- `lookup(query)` reads one price through the cache. It returns `null` when the catalog has no price for the query.
- `importPrices(format, text)` decodes the text and stores only the new and the changed prices. It returns `{ received, changed }`.
- `exportPrices(format, filter)` encodes the stored prices in identity order. The optional filter selects a `sku`, a `region`, or both.
- `reprice({ sku, region, percent, validFrom })` changes each matching price by `percent` and rounds to whole cents. A percent of `-100` or less is a `RangeError`.
- `regionsOf(sku)` lists the regions that have at least one price for the SKU.
