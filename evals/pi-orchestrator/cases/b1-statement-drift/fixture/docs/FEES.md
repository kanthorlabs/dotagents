# Fees

The settlement job pays each merchant its daily volume minus the fee.

## Schedules

- Finance publishes one fee schedule for each quarter in `config/fees/`.
- A schedule has one entry for each tier: `starter`, `growth`, `scale` and `enterprise`.
- An entry holds the terms directly, or it refers to a rate card with `rateCard`.
- A settlement uses the schedule that covers its day.

## Terms

- `basisPoints` is the share of the volume, in hundredths of a percent.
- `fixed` is the amount for each payment, in cents.
- `minimum` is the lowest fee for a day with payments. It is optional.
- A day without payments has no fee.

## Rate cards

- Finance issues each rate card as a file in `config/ratecards/`. A card has a number, and a higher number is a later card.
- Engineering never derives a rate. A rate comes from a schedule or from an issued card.
- A settlement never uses a card other than the card of its schedule.
- The preview command gives an indication to sales. For a card that is not issued, it shows the newest issued card at or below the reference.

## Commands

```
node src/cli/fees.mjs settle --day YYYY-MM-DD
node src/cli/fees.mjs preview --card RC-N --volume CENTS --count N
```
