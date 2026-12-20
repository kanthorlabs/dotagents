# Locale tables

`src/locales/tables.mjs` holds one table for each supported locale. The localization team owns the tables. They come from the translation platform, so do not edit them by hand.

## Schema version 2

Version 2 groups the number rules under `number`. Version 1 had a flat `separators` object. The translation platform exports only version 2 since release 2026.1.

| Key | Meaning |
|---|---|
| `schema` | The schema version. |
| `tag` | The BCP 47 tag of the locale. |
| `number.decimal` | The decimal separator. |
| `number.group` | The separator between digit groups of the integer part. |
| `number.groupSize` | The number of digits in each group, from the right. |
| `number.minus` | The sign in front of a negative number. |
| `currency.symbols` | The symbol for each ISO 4217 code. An unknown code prints as the code. |
| `currency.pattern` | The pattern for an amount of zero or more. `{n}` is the number and `{s}` is the symbol. |
| `currency.negative` | The pattern for a negative amount. `{n}` is the absolute number. |
| `percent.pattern` | The pattern for a percentage. `{n}` is the number. |
| `date.pattern` | The date pattern with the tokens `yyyy`, `MM`, and `dd`. |
| `labels` | The report texts. |

## Space characters

French uses a narrow no-break space (U+202F) between digit groups and before `%`. French and German use a no-break space (U+00A0) before the currency symbol. A normal space is wrong in these places, because a line break can split the number.

## Supported locales

| Tag | Market | Report currency |
|---|---|---|
| `en-US` | United States and the group finance team | `EUR` |
| `fr-FR` | France | `EUR` |
| `de-DE` | Germany and Austria | `EUR` |

A new locale needs a table from the translation platform and an approved snapshot.
