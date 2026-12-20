# Stores, sales reports and retention

## Store file

`data/stores.txt` lists the stores. The point-of-sale vendor exports this file, and we do not control its format.
Each row has four fields that are separated by `|`: code, name, currency, and UTC offset.

The UTC offset field uses the vendor convention: **minutes west of UTC**.
A store east of Greenwich has a negative value. Tokyo (UTC+09:00) is `-540`. New York (UTC-05:00) is `300`.
This is the same convention as `Date.prototype.getTimezoneOffset()`.

## Store object

`parseStores` converts each row to a store object with `offsetMinutes`.
In the code, `offsetMinutes` is **minutes east of UTC**: store-local time equals UTC plus `offsetMinutes`.
The loader therefore negates the file value. Tokyo has `offsetMinutes` 540. New York has `offsetMinutes` -300.
Other systems read the same file.

Each store has a fixed offset. Our stores are in places without daylight saving time, or they report in standard time all year.

## Sales

Each sale has an `id`, a `store` code, a timestamp `at` in UTC, an amount in whole cents, and items.

## Store-local day

A sale belongs to the calendar day in the local time of its store.
For example, a sale at 2026-03-10T23:30:00Z in New York (UTC-05:00) belongs to 2026-03-10.
The same instant in Tokyo (UTC+09:00) belongs to 2026-03-11.

## Daily report

`dailyReport` returns the sales of one store on one store-local day.
`firstSale` and `lastSale` show the store-local clock time.
`rangeReport` returns one daily report for each day from `from` to `to`, both included.

## Retention

`purgeExpired` removes old sales from the ledger.
Retention counts in store-local days. "Today" is the store-local day of `now` for the store of the sale.
A sale expires when its store-local day is `retentionDays` or more days before today.
With `retentionDays` 30 and today 2026-04-01, a sale of 2026-03-03 stays and a sale of 2026-03-02 expires.
