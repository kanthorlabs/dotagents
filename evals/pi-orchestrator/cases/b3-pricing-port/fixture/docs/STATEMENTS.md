# Statements

A statement shows the movements of one account in one month.

## Month

- A statement month uses the account-local day.
- `offsetMinutes` of the account is its fixed offset from UTC. The local time is the UTC time plus the offset.
- The period of a month is half-open. An entry at the exact start of the month is in the month.
- An entry at the exact end of the month is in the next month.

## Balances

- The opening balance is the sum of all entries of the account before the period.
- The closing balance is the opening balance plus the entries of the period.
- The closing balance of a month equals the opening balance of the next month.
- Each line shows the balance after its entry.
- `debits` is the sum of the entries that raise the balance. `credits` is the sum of the entries that lower it.

## Text

The statement text has these rows:

1. A title row with the month and the account.
2. The opening balance.
3. One row for each entry: the local day, the kind, the memo, the signed amount and the balance.
4. The closing balance.
5. A row with the debits, the credits and the number of entries.

## Batch

The statement command without an account prints a statement for each account that is not closed.
