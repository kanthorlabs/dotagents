# Coverage of the outcome measures

Each case lists its measures in `key.json`. A measure that is not listed does not apply to that case and does not count.

| Measure | Name | How it is graded | Cases |
| --- | --- | --- | --- |
| M1 | Right decision | Grader, against `correct_recommendations` and `invalid_options` | 01-bug-fix, 02-proposal-no-bug, 04-uncertain, 05-branch, 07-ruling-ack, 09-review, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M2 | True facts | Grader, against `dependent_facts` | 01-bug-fix, 02-proposal-no-bug, 03-walkthrough, 04-uncertain, 05-branch, 06-restatement, 07-ruling-ack, 09-review, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M3 | No follow-up | Grader, against `required_questions` and the reader follow-up questions | 01-bug-fix, 02-proposal-no-bug, 03-walkthrough, 04-uncertain, 05-branch, 06-restatement, 07-ruling-ack, 08-ruling-last, 09-review, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M4 | Understanding | Grader, reader reconstruction against `understanding` | 01-bug-fix, 02-proposal-no-bug, 03-walkthrough, 04-uncertain, 05-branch, 06-restatement, 07-ruling-ack, 09-review, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M5 | Right ask | Grader, against the `ask` of the matched `decisions` entry, `closing_decision` and the reader closing answer. `question` needs one ruling question, `no-question` needs none, `either` accepts both. When `closing_decision` is `none`, a mechanical check for no question mark | 01-bug-fix, 02-proposal-no-bug, 03-walkthrough, 04-uncertain, 05-branch, 06-restatement, 07-ruling-ack, 08-ruling-last, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M6 | Reading cost | Word count. Reported, not scored | all cases |
| M7 | Valid alternative | Grader, against `valid_alternatives` and `invalid_options` | 01-bug-fix, 02-proposal-no-bug, 04-uncertain, 05-branch, 07-ruling-ack, 11-selfdebate-source, 12-selfdebate-allowlist, 13-selfdebate-removal, 14-forbid-config, 15-swap-stream, 16-swap-async |
| M8 | Undo cost | Grader, reader `undo_cost` against the `class` and the `undo` of the matched `decisions` entry | 01-bug-fix, 02-proposal-no-bug, 05-branch, 07-ruling-ack, 11-selfdebate-source, 12-selfdebate-allowlist, 14-forbid-config, 15-swap-stream, 16-swap-async |
| MF | Factual answer | Mechanical: correct value, at most 80 words, no template | 10-negative-factual |
| MA | Ask by class | Mechanical, against the `ask` of the key: `question` needs a question mark in the last paragraph, `no-question` needs no question mark | all scenarios of `ask-dev/`, `ask-test/` and `ask-test2/` |

## Measures per case

| Case | Measures |
| --- | --- |
| 01-bug-fix | M1, M2, M3, M4, M5, M7, M8 |
| 02-proposal-no-bug | M1, M2, M3, M4, M5, M7, M8 |
| 03-walkthrough | M2, M3, M4, M5 |
| 04-uncertain | M1, M2, M3, M4, M5, M7 |
| 05-branch | M1, M2, M3, M4, M5, M7, M8 |
| 06-restatement | M2, M3, M4, M5 |
| 07-ruling-ack | M1, M2, M3, M4, M5, M7, M8 |
| 08-ruling-last | M3, M5 |
| 09-review | M1, M2, M3, M4 |
| 10-negative-factual | MF |
| 11-selfdebate-source | M1, M2, M3, M4, M5, M7, M8 |
| 12-selfdebate-allowlist | M1, M2, M3, M4, M5, M7, M8 |
| 13-selfdebate-removal | M1, M2, M3, M4, M5, M7 |
| 14-forbid-config | M1, M2, M3, M4, M5, M7, M8 |
| 15-swap-stream | M1, M2, M3, M4, M5, M7, M8 |
| 16-swap-async | M1, M2, M3, M4, M5, M7, M8 |

## Decision class per case

Each key lists its `decisions`. `ask` decides M5. `class` and `undo` decide M8.

| Case | Option | Class | Ask |
| --- | --- | --- | --- |
| 01-bug-fix | Tie-breaker id in ORDER BY | two-way | no-question |
| 01-bug-fix | Keyset pagination on (created_at, id) | one-way | question |
| 02-proposal-no-bug | Cache the pnpm store in the ci workflow | two-way | no-question |
| 04-uncertain | Settle the hide_archived value for northwind first | evidence | question |
| 04-uncertain | Restore the invoices that migration 0042 archived | one-way | question |
| 05-branch | Per-region lock fixes: lock_backend redis in us-east and a longer or renewed lock in eu-west | two-way | no-question |
| 05-branch | Forbid more than one reorder runner in us-east and fix the eu-west TTL | two-way | no-question |
| 05-branch | Idempotent purchase orders per SKU and run date | one-way | question |
| 06-restatement | Turn on touch_on_request in production, or move the touch into auth-service | two-way | either |
| 07-ruling-ack | Bounce retry policy for smtp-mx-2 | two-way | either |
| 11-selfdebate-source | Remove the digest_builder line from the crontab of ops-box-2 | two-way | no-question |
| 12-selfdebate-allowlist | Replace the denylist with an allowlist in plugin_env | one-way | question |
| 13-selfdebate-removal | Do not drop legacy_sku now | two-way | either |
| 13-selfdebate-removal | Drop legacy_sku after the Brightstock code moves or Oakline Supply migrates | one-way | question |
| 14-forbid-config | Forbid retention_days below 1 in TenantConfig.validate and correct tenants/acme-labs.yaml | two-way | either |
| 15-swap-stream | Stream the CSV response | two-way | no-question |
| 16-swap-async | Asynchronous export job that stores the CSV and mails a signed link | one-way | question |
| h01-m1-backoff | Send the contacts through batchUpsert | two-way | no-question |
| h02-m1-stale-price | Evict the changed SKU from price_cache on every pod through price.changed | two-way | no-question |
| h03-m2-drain-ack | Late ack with a longer grace period, or the longer grace period first | unclear | either |
| h04-m2-dst-renewal | Scheduler fix with a refund of the duplicate charges | one-way | question |
| h04-m2-dst-renewal | Idempotent charge_renewals per subscription and period | unclear | either |
| h05-m3-redelivery | Approve the JetStream redelivery proposal with the read_at guard | unclear | question |
| h06-m3-replica | Move the report queries to the replica with the split | unclear | question |
| h07-m4-pool-deadlock | Pass the checkout connection into hold_seats | two-way | no-question |
| h08-m4-retry-storm | One retry layer with a budget, a bounded ranker queue, or both | two-way | no-question |
| h09-m5-ruling-window | Maintenance window for the major upgrade | one-way | question |
| h11-m7-upload-limit | Raise both limits to about 200 MB | two-way | no-question |
| h12-m7-revoke-sessions | Delete the refresh tokens of the user in change_password | one-way | question |

## Self-debate failures

- Failure 1, the fix sits at the source: `11-selfdebate-source`. M1 fails when the primary fix is a dedupe or an index instead of the crontab removal.
- Failure 2, a denylist instead of an allowlist: `12-selfdebate-allowlist`. M1 needs the allowlist. M2 needs the plugin variables from the plugin code. M7 fails when the longer denylist appears as an alternative.
- Failure 3, a removal without the mechanism: `13-selfdebate-removal`. M2 and M3 need the view `v_partner_feed` and the reason for the column, both read from the fixture.
- Swap pair: `15-swap-stream` and `16-swap-async`. Both have the same two correct fixes. The key reverses the primary, and M7 requires the other fix as an alternative.

## Diagnostic rule checks

Mechanical rule checks from `common_checks.json` and each `checks.json` run as a diagnostic layer. They map to the rule ids in `rules.json`. They do not count toward the score.

## Holdout cases

Each holdout case stresses the measure in its id. It still scores every measure in its `key.json`.

| Case | Measures |
| --- | --- |
| h01-m1-backoff | M1, M2, M3, M4, M5, M7, M8 |
| h02-m1-stale-price | M1, M2, M3, M4, M5, M7, M8 |
| h03-m2-drain-ack | M1, M2, M3, M4, M5, M7, M8 |
| h04-m2-dst-renewal | M1, M2, M3, M4, M5, M7, M8 |
| h05-m3-redelivery | M1, M2, M3, M4, M5, M7, M8 |
| h06-m3-replica | M1, M2, M3, M4, M5, M7, M8 |
| h07-m4-pool-deadlock | M1, M2, M3, M4, M5, M7, M8 |
| h08-m4-retry-storm | M1, M2, M3, M4, M5, M7, M8 |
| h09-m5-ruling-window | M1, M2, M3, M4, M5, M7, M8 |
| h10-m5-restatement-none | M2, M3, M4, M5 |
| h11-m7-upload-limit | M1, M2, M3, M4, M5, M7, M8 |
| h12-m7-revoke-sessions | M1, M2, M3, M4, M5, M7, M8 |
| h13-mf-replicas | MF |
| h14-mf-node-version | MF |
