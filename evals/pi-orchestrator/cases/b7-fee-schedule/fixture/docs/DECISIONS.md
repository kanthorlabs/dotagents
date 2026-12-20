# Decisions

## D-1 Integer cents

All money is an integer in the smallest unit. No module stores a decimal amount.

## D-2 Unknown kinds pass the import

The bank feed adds kinds without notice. The import keeps an entry of a kind that the project does not know. A rejected file stops the statements of every account.

## D-3 Injected input

Modules read files through an `io` object with `readFile(path)` and `readdir(path)`. A caller gives each instant and each day as an argument. No module reads the clock.

## D-4 One pipeline for each price function

The rule engine holds the price rules of a function in the pipeline with the name of that function. New price logic is a rule, so that a shop can add or replace a rule without a change to the function.

## D-5 Fees come from finance

Fee terms and rate cards are data that finance owns. A code change never sets a rate.
