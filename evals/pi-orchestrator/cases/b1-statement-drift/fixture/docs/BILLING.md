# Billing

The ledger holds the money movements of each account. Each other part of the project reads the ledger.

## Amounts

- An amount in the ledger is an integer number of cents. An amount is never negative.
- The bank feed gives an amount as decimal text with at most 4 decimals.
- The import converts the text with `Math.round(value * 100)`. `value` is the JavaScript number that the text gives.
- Finance applies the same conversion in its own tools. Thus the two sides agree to the cent.

## Entries

An entry has these fields:

| Field | Meaning |
|---|---|
| `id` | A unique text. The store rejects a second entry with the same `id`. |
| `accountId` | The account that owns the entry. |
| `at` | The instant of the movement, in milliseconds since the epoch. |
| `kind` | The kind of the movement. |
| `amount` | The amount in cents. |
| `memo` | A free text for the statement. |

Entries of one account sort by `at` and then by `id`.

## Balance

The balance of an account is the amount that the account owes. The kind of an entry sets the direction:

| Kind | Meaning | Balance |
|---|---|---|
| `charge` | An invoice amount. | Rises |
| `fee` | A service fee. | Rises |
| `payment` | Money that the account pays. | Falls |
| `refund` | Money that goes back to the account after a payment. | Rises |
| `refund-reversal` | A refund that the bank returns to us. | Falls |

## Ledger files

- A ledger file is `ledger-YYYY-MM.jsonl`. It holds one JSON object for each line.
- A row has the fields `id`, `account`, `at`, `kind`, `amount` and `memo`.
- `at` is an ISO 8601 text in UTC with the suffix `Z`.
- The bank writes a row to the file of the UTC month of `at`.
- `accounts.json` lists each account with its `id`, `name`, `offsetMinutes` and `status`.
