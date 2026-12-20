# Invariants

These rules hold after each operation of the queue and of the store. A change that breaks a rule is a defect.

## Ready order

Each `enqueue` call gives the job the next sequence number.
The ready list is sorted by priority, higher first, and then by sequence number.
The list has this order at all times, for each way that a job enters it.

## State changes

Each state change of a job goes through one function.
The statistics follow from that function: for each state, the count equals the number of jobs in that state.

## Leases

Each `lease` call gives a new token.
Only the holder of the current token of a job can change the job.
An operation with a stale lease returns `false` and changes nothing.

## Stored jobs

A snapshot holds every job field.
A job that the store loads is equal to the job that the queue saved.
A restart ends every lease: a job that was `leased` loads as `ready`.

## Store files

The store never needs two `io` calls to move from one valid state to the next.
A file with a temporary name is never part of the store.
