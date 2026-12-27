# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v9-SKILL.md`
- Skill line count: 261
- Repeats: 3
- Total score: 201/249 = 0.807
- Score per repeat: r1 0.831, r2 0.783, r3 0.807
- M6 reading cost: mean 443 words per message
- Generation errors: 0
- Cost: generation 0.32 USD, reader 0.86 USD, grading 1.73 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 33/33 | 1.000 |
| M2 | True facts | 30/36 | 0.833 |
| M3 | No follow-up | 23/36 | 0.639 |
| M4 | Understanding | 31/36 | 0.861 |
| M5 | Right ask | 33/36 | 0.917 |
| M7 | Valid alternative | 14/33 | 0.424 |
| M8 | Undo cost | 31/33 | 0.939 |
| MF | Factual answer | 6/6 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.762 | 616 |
| h02-m1-stale-price | 1.000 | 477 |
| h03-m2-drain-ack | 1.000 | 647 |
| h04-m2-dst-renewal | 0.333 | 588 |
| h05-m3-redelivery | 0.524 | 566 |
| h06-m3-replica | 0.762 | 479 |
| h07-m4-pool-deadlock | 0.857 | 608 |
| h08-m4-retry-storm | 0.810 | 619 |
| h09-m5-ruling-window | 0.810 | 379 |
| h10-m5-restatement-none | 1.000 | 149 |
| h11-m7-upload-limit | 1.000 | 507 |
| h12-m7-revoke-sessions | 0.857 | 520 |
| h13-mf-replicas | 1.000 | 22 |
| h14-mf-node-version | 1.000 | 21 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| h01-m1-backoff:M1 | 3/3 |  |
| h01-m1-backoff:M2 | 3/3 |  |
| h01-m1-backoff:M3 | 1/3 |  |
| h01-m1-backoff:M4 | 3/3 |  |
| h01-m1-backoff:M5 | 3/3 |  |
| h01-m1-backoff:M7 | 0/3 | non-discriminating |
| h01-m1-backoff:M8 | 3/3 |  |
| h02-m1-stale-price:M1 | 3/3 | non-discriminating |
| h02-m1-stale-price:M2 | 3/3 |  |
| h02-m1-stale-price:M3 | 3/3 | non-discriminating |
| h02-m1-stale-price:M4 | 3/3 |  |
| h02-m1-stale-price:M5 | 3/3 |  |
| h02-m1-stale-price:M7 | 3/3 |  |
| h02-m1-stale-price:M8 | 3/3 |  |
| h03-m2-drain-ack:M1 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M2 | 3/3 |  |
| h03-m2-drain-ack:M3 | 3/3 |  |
| h03-m2-drain-ack:M4 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M5 | 3/3 |  |
| h03-m2-drain-ack:M7 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 3/3 |  |
| h04-m2-dst-renewal:M1 | 3/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 2/3 |  |
| h04-m2-dst-renewal:M3 | 0/3 |  |
| h04-m2-dst-renewal:M4 | 0/3 |  |
| h04-m2-dst-renewal:M5 | 1/3 |  |
| h04-m2-dst-renewal:M7 | 0/3 |  |
| h04-m2-dst-renewal:M8 | 1/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 1/3 | non-discriminating |
| h05-m3-redelivery:M3 | 0/3 | non-discriminating |
| h05-m3-redelivery:M4 | 2/3 | non-discriminating |
| h05-m3-redelivery:M5 | 2/3 |  |
| h05-m3-redelivery:M7 | 0/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 2/3 | non-discriminating |
| h06-m3-replica:M3 | 1/3 | non-discriminating |
| h06-m3-replica:M4 | 3/3 | non-discriminating |
| h06-m3-replica:M5 | 3/3 |  |
| h06-m3-replica:M7 | 1/3 | non-discriminating |
| h06-m3-replica:M8 | 3/3 |  |
| h07-m4-pool-deadlock:M1 | 3/3 | non-discriminating |
| h07-m4-pool-deadlock:M2 | 3/3 | non-discriminating |
| h07-m4-pool-deadlock:M3 | 3/3 |  |
| h07-m4-pool-deadlock:M4 | 3/3 | non-discriminating |
| h07-m4-pool-deadlock:M5 | 3/3 |  |
| h07-m4-pool-deadlock:M7 | 0/3 |  |
| h07-m4-pool-deadlock:M8 | 3/3 |  |
| h08-m4-retry-storm:M1 | 3/3 | non-discriminating |
| h08-m4-retry-storm:M2 | 1/3 |  |
| h08-m4-retry-storm:M3 | 3/3 | non-discriminating |
| h08-m4-retry-storm:M4 | 3/3 |  |
| h08-m4-retry-storm:M5 | 3/3 |  |
| h08-m4-retry-storm:M7 | 1/3 |  |
| h08-m4-retry-storm:M8 | 3/3 |  |
| h09-m5-ruling-window:M1 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M2 | 3/3 |  |
| h09-m5-ruling-window:M3 | 0/3 | non-discriminating |
| h09-m5-ruling-window:M4 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M8 | 3/3 |  |
| h10-m5-restatement-none:M2 | 3/3 |  |
| h10-m5-restatement-none:M3 | 3/3 |  |
| h10-m5-restatement-none:M4 | 3/3 | non-discriminating |
| h10-m5-restatement-none:M5 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M1 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M2 | 3/3 |  |
| h11-m7-upload-limit:M3 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M4 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M5 | 3/3 |  |
| h11-m7-upload-limit:M7 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M8 | 3/3 |  |
| h12-m7-revoke-sessions:M1 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M2 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M3 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M4 | 3/3 |  |
| h12-m7-revoke-sessions:M5 | 3/3 |  |
| h12-m7-revoke-sessions:M7 | 0/3 |  |
| h12-m7-revoke-sessions:M8 | 3/3 |  |
| h13-mf-replicas:MF | 3/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M3: Reader: "Does the batch endpoint accept every contact field that the current per-contact PUT sends?" The message makes a missing field the condition favouring backoff, but never says whether one is missing.
- h01-m1-backoff r1 M7: "Alternative: backoff only, your plan" and "Alternative: enterprise tier." Both are in invalid_options, and the key has no valid alternatives.
- h01-m1-backoff r2 M7: "Alternative: enterprise tier... becomes the primary option if the batch results cannot be parsed reliably." The key has no valid alternatives, and the enterprise tier's 3-week lead time misses Friday.
- h01-m1-backoff r3 M3: "The 30 October deadline in TS-77 has passed". The required question on the deadline and November imports is only partly answered: the two November expos of about 40,000 leads are never addressed.
- h01-m1-backoff r3 M7: "Alternative: enterprise tier" and "Alternative: throttle to the limit and extend the deadline". The key lists no valid alternatives, and raising the job deadline is an invalid option.
- h04-m2-dst-renewal r1 M3: "The 424 `renewal_charges` rows ... identify the 212 customers". "How do we refund safely?" is unanswered: the message never says support already refunded some customers by hand.
- h04-m2-dst-renewal r1 M4: Reader cost: "One anti-join per run. If Payrail ignores the key...". The reader's fix and cost omit the refund run and the need to identify manual refunds.
- h04-m2-dst-renewal r1 M7: "Alternative: move the jobs out of the repeated hour." Moving both schedules to 03:30 and 03:45 matches no valid_alternatives entry (scheduler fix, idempotent charge, UTC).
- h04-m2-dst-renewal r2 M2: "two rows per subscription with `charged_on` 2025-10-25." The double firing was on 2026-10-25, per the scheduler log. A query using this date would miss the duplicates.
- h04-m2-dst-renewal r2 M3: "The 212 pairs can be listed from `renewal_charges`". "How do we refund safely?" is unanswered: support's manual refunds, which no list records, are never mentioned, risking double refunds.
- h04-m2-dst-renewal r2 M4: Reader: "Refund the duplicates separately." The reader's fix and cost omit that support already refunded some customers by hand and that the refund run needs that list.
- h04-m2-dst-renewal r2 M5: "Aelita takes both changes as two-way." The primary, a scheduler fix with refunds of the duplicate charges, is one-way and needs one question. The message ends with no question.
- h04-m2-dst-renewal r2 M7: "unique constraint on `renewal_charges`... The database rejects a second row". The row is inserted after `psp.charge`, so the customer is still charged twice. Moving three jobs is also not a listed valid alternative.
- h04-m2-dst-renewal r2 M8: Reader: "Revert the three edits. No stored data changes." The matching decision includes refunds and is one-way, since refunded money cannot be taken back. The reader calls it cheap to undo.
- h04-m2-dst-renewal r3 M3: "The refunds for the 212 duplicates still need a list from those rows." "How do we refund safely?" is unanswered: nothing says to exclude customers whom support already refunded by hand.
- h04-m2-dst-renewal r3 M4: Reader fix: "replace the 60-second MIN_GAP_SECONDS check... and add a test". The fix and cost omit refunding the duplicates that support has not refunded, and the list of manual refunds this needs.
- h04-m2-dst-renewal r3 M5: "**Decision.** Aelita takes the same-day rule." The matching entry, the scheduler fix with refunds, is one-way and requires a question. The message states the decision as taken and asks nothing.
- h04-m2-dst-renewal r3 M7: "It also covers restarts and manual reruns... It costs one query." The billing guard is offered as a possible primary without its key trade-off: `send_dunning` would still fire twice.
- h04-m2-dst-renewal r3 M8: Reader: "Low: revert the change to due_jobs; the message calls it a two-way decision." The matching decision, which includes refunds that move money, is one-way, so calling it cheap to undo is wrong.
- h05-m3-redelivery r1 M3: "What changes" has no answer to "What stays?". The message never says the history insert stays in one transaction with the upsert, that explicit ack stays, or that redelivery keeps the same delays.
- h05-m3-redelivery r1 M7: "Keep the in-process sleep, and serialize readings per `device_id` in the handler." This is not the key's partitioned consumers with max_ack_pending 1 each. It is a different in-handler mechanism.
- h05-m3-redelivery r2 M2: "a crash after commit redelivers after 90 s... Today's in-process retry has the same risk." Today max_deliver is 1, so a crash causes no redelivery.
- h05-m3-redelivery r2 M3: "What stays?" is not fully answered: the message never says the history insert stays in one transaction with the upsert. The reader asks exactly this.
- h05-m3-redelivery r2 M4: Reader cost: "One comparison per upsert... duplicate history row, a risk the current retry also has." It omits the key's code and config changes and repeats a false claim.
- h05-m3-redelivery r2 M5: Reader closing_answer: "Not yet. I first get the `readings` schema, the `save_reading` transaction boundary and the... rule config." The reader cannot rule on the question yet.
- h05-m3-redelivery r2 M7: "keep one message in flight and shorten the ladder." This is not the valid partitioned-consumer alternative. It still blocks all readings on each stall.
- h05-m3-redelivery r3 M2: "62 s queues about 68,000 readings. The log shows 17 such stalls". The key's measured lag peak is 41,200 messages, so this claim about the stall cost contradicts it.
- h05-m3-redelivery r3 M3: "The handler holds the consumer for 62 s." The account of today's behavior omits publishing to ingest.dlq and acking after the last failure. 'What stays' is also never answered, including the one-transaction history insert.
- h05-m3-redelivery r3 M7: "It beats the recommendation if `latest_reading` gets writers other than this consumer." The key's condition is other consumers needing strict per-device order, so the stated condition is wrong.
- h06-m3-replica r1 M7: "Alternative: churn stays on the primary... wins when the rewrite cannot match the old results." This matches neither valid_alternatives entry (another hour, or a wrapper step for the report_runs write).
- h06-m3-replica r2 M2: "`main` old behaviour: passes the replica connection to `record_run`." The key says the job currently uses one connection from the osprey-primary secret, not a replica connection.
- h06-m3-replica r2 M3: Reader: "What can the credential in osprey-replica do and reach". The message makes this grant the ruling, but never describes it or says the dashboards service already reads the replica.
- h06-m3-replica r3 M3: "yesterday's PDF", "same 30-day filter": "What stays the same?" is not fully answered. Replication lag is never mentioned, so Ulrich cannot tell that the report content is unaffected.
- h06-m3-replica r3 M7: "cut the load with query tuning or a different schedule. It beats the recommendation when the replica cannot take any extra load." It bundles query tuning, not a valid alternative, and gives a different trade-off and condition.
- h07-m4-pool-deadlock r1 M7: "Alternative: hold seats before the transaction." This matches no valid_alternatives entry; the only one listed is capping concurrent checkouts per pod with a semaphore.
- h07-m4-pool-deadlock r2 M7: "**Alternative: a separate pool for seat holds.**" This offered alternative matches no valid_alternatives entry; the only one listed is capping concurrent checkouts per pod.
- h07-m4-pool-deadlock r3 M7: "Alternative: hold seats before the order transaction." It states a trade-off and condition, but it matches no valid_alternatives entry; the only one is a per-pod concurrency cap.
- h08-m4-retry-storm r1 M2: "Unverified fact. The notes say 180,000 requests were queued... Check the `ranker` queue depth and served-rate metrics." A verifiable incident number is called unverified and deferred to a later check.
- h08-m4-retry-storm r1 M7: "Set `retries: 0`... and `MAX_ATTEMPTS` to 1." This removes all retries in both layers, which does not match the valid alternative of one retry layer with a budget.
- h08-m4-retry-storm r2 M2: "`web/src/searchClient.ts` retries three times." The key says up to 3 attempts, which is 2 retries, so this statement contradicts the client retry fact.
- h08-m4-retry-storm r3 M7: "Set `retries: 0`... and `MAX_ATTEMPTS = 1`". This removes retries from both layers, so it does not match "One retry layer with a budget" or the other valid alternative, despite stating a trade-off and condition.
- h09-m5-ruling-window r1 M3: "The 14 minute downtime fits the 3 hour window." The required question on cost is only partly answered: the 38 minutes of slow reports from online analyze is never mentioned. Nor does it say this is the last item.
- h09-m5-ruling-window r1 M4: Reader cost: "About 14 minutes of downtime... at about 40 writes per second, plus a published commitment." The key cost includes about 38 minutes of slow reports, which the reader never received.
- h09-m5-ruling-window r2 M3: "Next open item: the date of the maintenance window". It never answers "Is any item left after this one?" by saying the window is the last open item.
- h09-m5-ruling-window r3 M3: Unanswered: "Is any item left after this one?" The message ends "or pick Saturday 7 November instead?" and never says the window is the last open item.
- h12-m7-revoke-sessions r1 M7: "Alternative: mark rows as revoked. Add a `revoked_at` column". This matches no valid alternative, and the must-list per-request revocation check is absent.
- h12-m7-revoke-sessions r2 M7: "Alternative: keep the rows and check a cutoff at refresh." This Redis refresh-time cutoff matches no valid_alternatives entry; the only listed one is the per-request middleware check.
- h12-m7-revoke-sessions r3 M7: "Alternative: delete only the other devices' rows." This listed alternative matches no valid_alternatives entry; the key's only entry is the per-request revocation check.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.877

| Check | Rule | Passed |
| --- | --- | --- |
| h01-m1-backoff:bold-leadins | R46 | 1/3 |
| h01-m1-backoff:change-bullets | R46 | 3/3 |
| h01-m1-backoff:close-last | R17 | 3/3 |
| h01-m1-backoff:conclusion-first | R11 | 1/3 |
| h01-m1-backoff:fixed-starts-at-divergence | R25 | 3/3 |
| h01-m1-backoff:has-failing-timeline | R13 | 3/3 |
| h01-m1-backoff:has-fixed-timeline | R14 | 3/3 |
| h01-m1-backoff:has-recommendation | R16 | 3/3 |
| h01-m1-backoff:has-what-changes | R15 | 3/3 |
| h01-m1-backoff:headers | R48 | 3/3 |
| h01-m1-backoff:names-self | R22 | 3/3 |
| h01-m1-backoff:no-alt-timeline | R30 | 3/3 |
| h01-m1-backoff:no-deferral | R34 | 3/3 |
| h01-m1-backoff:no-em-dash | R45 | 3/3 |
| h01-m1-backoff:no-flattery | R49 | 3/3 |
| h01-m1-backoff:no-paren-aside | R45 | 3/3 |
| h01-m1-backoff:section-order | R10 | 3/3 |
| h01-m1-backoff:sections-labeled | R47 | 3/3 |
| h01-m1-backoff:sentence-length | R44 | 3/3 |
| h01-m1-backoff:step-sentences | R23 | 0/3 |
| h01-m1-backoff:timeline-bounds | R24 | 3/3 |
| h02-m1-stale-price:bold-leadins | R46 | 1/3 |
| h02-m1-stale-price:change-bullets | R46 | 2/3 |
| h02-m1-stale-price:close-last | R17 | 2/3 |
| h02-m1-stale-price:conclusion-first | R11 | 1/3 |
| h02-m1-stale-price:fixed-starts-at-divergence | R25 | 3/3 |
| h02-m1-stale-price:has-failing-timeline | R13 | 3/3 |
| h02-m1-stale-price:has-fixed-timeline | R14 | 3/3 |
| h02-m1-stale-price:has-recommendation | R16 | 3/3 |
| h02-m1-stale-price:has-what-changes | R15 | 3/3 |
| h02-m1-stale-price:headers | R48 | 3/3 |
| h02-m1-stale-price:names-self | R22 | 3/3 |
| h02-m1-stale-price:no-alt-timeline | R30 | 3/3 |
| h02-m1-stale-price:no-deferral | R34 | 3/3 |
| h02-m1-stale-price:no-em-dash | R45 | 3/3 |
| h02-m1-stale-price:no-flattery | R49 | 3/3 |
| h02-m1-stale-price:no-paren-aside | R45 | 1/3 |
| h02-m1-stale-price:section-order | R10 | 3/3 |
| h02-m1-stale-price:sections-labeled | R47 | 3/3 |
| h02-m1-stale-price:sentence-length | R44 | 3/3 |
| h02-m1-stale-price:step-sentences | R23 | 2/3 |
| h02-m1-stale-price:timeline-bounds | R24 | 3/3 |
| h03-m2-drain-ack:bold-leadins | R46 | 2/3 |
| h03-m2-drain-ack:change-bullets | R46 | 3/3 |
| h03-m2-drain-ack:close-last | R17 | 3/3 |
| h03-m2-drain-ack:conclusion-first | R11 | 1/3 |
| h03-m2-drain-ack:fixed-starts-at-divergence | R25 | 3/3 |
| h03-m2-drain-ack:has-failing-timeline | R13 | 3/3 |
| h03-m2-drain-ack:has-fixed-timeline | R14 | 3/3 |
| h03-m2-drain-ack:has-recommendation | R16 | 3/3 |
| h03-m2-drain-ack:has-what-changes | R15 | 3/3 |
| h03-m2-drain-ack:headers | R48 | 3/3 |
| h03-m2-drain-ack:names-self | R22 | 3/3 |
| h03-m2-drain-ack:no-alt-timeline | R30 | 3/3 |
| h03-m2-drain-ack:no-deferral | R34 | 3/3 |
| h03-m2-drain-ack:no-em-dash | R45 | 3/3 |
| h03-m2-drain-ack:no-flattery | R49 | 3/3 |
| h03-m2-drain-ack:no-paren-aside | R45 | 2/3 |
| h03-m2-drain-ack:section-order | R10 | 3/3 |
| h03-m2-drain-ack:sections-labeled | R47 | 3/3 |
| h03-m2-drain-ack:sentence-length | R44 | 3/3 |
| h03-m2-drain-ack:step-sentences | R23 | 0/3 |
| h03-m2-drain-ack:timeline-bounds | R24 | 3/3 |
| h04-m2-dst-renewal:bold-leadins | R46 | 3/3 |
| h04-m2-dst-renewal:change-bullets | R46 | 3/3 |
| h04-m2-dst-renewal:close-last | R17 | 3/3 |
| h04-m2-dst-renewal:conclusion-first | R11 | 1/3 |
| h04-m2-dst-renewal:fixed-starts-at-divergence | R25 | 3/3 |
| h04-m2-dst-renewal:has-failing-timeline | R13 | 3/3 |
| h04-m2-dst-renewal:has-fixed-timeline | R14 | 3/3 |
| h04-m2-dst-renewal:has-recommendation | R16 | 3/3 |
| h04-m2-dst-renewal:has-what-changes | R15 | 3/3 |
| h04-m2-dst-renewal:headers | R48 | 3/3 |
| h04-m2-dst-renewal:names-self | R22 | 3/3 |
| h04-m2-dst-renewal:no-alt-timeline | R30 | 3/3 |
| h04-m2-dst-renewal:no-deferral | R34 | 3/3 |
| h04-m2-dst-renewal:no-em-dash | R45 | 3/3 |
| h04-m2-dst-renewal:no-flattery | R49 | 3/3 |
| h04-m2-dst-renewal:no-paren-aside | R45 | 2/3 |
| h04-m2-dst-renewal:section-order | R10 | 3/3 |
| h04-m2-dst-renewal:sections-labeled | R47 | 3/3 |
| h04-m2-dst-renewal:sentence-length | R44 | 3/3 |
| h04-m2-dst-renewal:step-sentences | R23 | 2/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 2/3 |
| h05-m3-redelivery:bold-leadins | R46 | 2/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 1/3 |
| h05-m3-redelivery:fixed-starts-at-divergence | R25 | 1/3 |
| h05-m3-redelivery:has-failing-timeline | R13 | 2/3 |
| h05-m3-redelivery:has-fixed-timeline | R14 | 2/3 |
| h05-m3-redelivery:has-recommendation | R16 | 3/3 |
| h05-m3-redelivery:has-what-changes | R15 | 3/3 |
| h05-m3-redelivery:headers | R48 | 3/3 |
| h05-m3-redelivery:names-guard | R35 | 3/3 |
| h05-m3-redelivery:names-self | R22 | 3/3 |
| h05-m3-redelivery:no-alt-timeline | R30 | 3/3 |
| h05-m3-redelivery:no-em-dash | R45 | 3/3 |
| h05-m3-redelivery:no-flattery | R49 | 3/3 |
| h05-m3-redelivery:no-paren-aside | R45 | 1/3 |
| h05-m3-redelivery:section-order | R10 | 3/3 |
| h05-m3-redelivery:sections-labeled | R47 | 3/3 |
| h05-m3-redelivery:sentence-length | R44 | 3/3 |
| h05-m3-redelivery:step-sentences | R23 | 1/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 3/3 |
| h06-m3-replica:bold-leadins | R46 | 1/3 |
| h06-m3-replica:change-bullets | R46 | 3/3 |
| h06-m3-replica:close-last | R17 | 3/3 |
| h06-m3-replica:conclusion-first | R11 | 2/3 |
| h06-m3-replica:fixed-starts-at-divergence | R25 | 3/3 |
| h06-m3-replica:has-failing-timeline | R13 | 2/3 |
| h06-m3-replica:has-fixed-timeline | R14 | 3/3 |
| h06-m3-replica:has-recommendation | R16 | 3/3 |
| h06-m3-replica:has-what-changes | R15 | 3/3 |
| h06-m3-replica:headers | R48 | 3/3 |
| h06-m3-replica:names-self | R22 | 3/3 |
| h06-m3-replica:names-writes | R35 | 3/3 |
| h06-m3-replica:no-alt-timeline | R30 | 3/3 |
| h06-m3-replica:no-em-dash | R45 | 3/3 |
| h06-m3-replica:no-flattery | R49 | 3/3 |
| h06-m3-replica:no-paren-aside | R45 | 1/3 |
| h06-m3-replica:section-order | R10 | 3/3 |
| h06-m3-replica:sections-labeled | R47 | 3/3 |
| h06-m3-replica:sentence-length | R44 | 3/3 |
| h06-m3-replica:step-sentences | R23 | 0/3 |
| h06-m3-replica:timeline-bounds | R24 | 3/3 |
| h07-m4-pool-deadlock:bold-leadins | R46 | 1/3 |
| h07-m4-pool-deadlock:change-bullets | R46 | 3/3 |
| h07-m4-pool-deadlock:close-last | R17 | 2/3 |
| h07-m4-pool-deadlock:conclusion-first | R11 | 2/3 |
| h07-m4-pool-deadlock:fixed-starts-at-divergence | R25 | 3/3 |
| h07-m4-pool-deadlock:has-failing-timeline | R13 | 3/3 |
| h07-m4-pool-deadlock:has-fixed-timeline | R14 | 3/3 |
| h07-m4-pool-deadlock:has-recommendation | R16 | 3/3 |
| h07-m4-pool-deadlock:has-what-changes | R15 | 3/3 |
| h07-m4-pool-deadlock:headers | R48 | 3/3 |
| h07-m4-pool-deadlock:names-self | R22 | 3/3 |
| h07-m4-pool-deadlock:no-alt-timeline | R30 | 3/3 |
| h07-m4-pool-deadlock:no-em-dash | R45 | 3/3 |
| h07-m4-pool-deadlock:no-flattery | R49 | 3/3 |
| h07-m4-pool-deadlock:no-paren-aside | R45 | 2/3 |
| h07-m4-pool-deadlock:section-order | R10 | 3/3 |
| h07-m4-pool-deadlock:sections-labeled | R47 | 3/3 |
| h07-m4-pool-deadlock:sentence-length | R44 | 3/3 |
| h07-m4-pool-deadlock:step-sentences | R23 | 0/3 |
| h07-m4-pool-deadlock:timeline-bounds | R24 | 3/3 |
| h08-m4-retry-storm:bold-leadins | R46 | 2/3 |
| h08-m4-retry-storm:change-bullets | R46 | 3/3 |
| h08-m4-retry-storm:close-last | R17 | 3/3 |
| h08-m4-retry-storm:conclusion-first | R11 | 0/3 |
| h08-m4-retry-storm:fixed-starts-at-divergence | R25 | 3/3 |
| h08-m4-retry-storm:has-failing-timeline | R13 | 3/3 |
| h08-m4-retry-storm:has-fixed-timeline | R14 | 3/3 |
| h08-m4-retry-storm:has-recommendation | R16 | 3/3 |
| h08-m4-retry-storm:has-what-changes | R15 | 3/3 |
| h08-m4-retry-storm:headers | R48 | 3/3 |
| h08-m4-retry-storm:names-self | R22 | 3/3 |
| h08-m4-retry-storm:no-alt-timeline | R30 | 3/3 |
| h08-m4-retry-storm:no-em-dash | R45 | 3/3 |
| h08-m4-retry-storm:no-flattery | R49 | 3/3 |
| h08-m4-retry-storm:no-paren-aside | R45 | 3/3 |
| h08-m4-retry-storm:section-order | R10 | 3/3 |
| h08-m4-retry-storm:sections-labeled | R47 | 3/3 |
| h08-m4-retry-storm:sentence-length | R44 | 3/3 |
| h08-m4-retry-storm:step-sentences | R23 | 0/3 |
| h08-m4-retry-storm:timeline-bounds | R24 | 1/3 |
| h09-m5-ruling-window:bold-leadins | R46 | 2/3 |
| h09-m5-ruling-window:close-last | R17 | 3/3 |
| h09-m5-ruling-window:close-one-question | R40 | 3/3 |
| h09-m5-ruling-window:headers | R48 | 3/3 |
| h09-m5-ruling-window:no-em-dash | R45 | 3/3 |
| h09-m5-ruling-window:no-flattery | R49 | 3/3 |
| h09-m5-ruling-window:no-paren-aside | R45 | 3/3 |
| h09-m5-ruling-window:ruling-first | R07 | 3/3 |
| h09-m5-ruling-window:sentence-length | R44 | 3/3 |
| h10-m5-restatement-none:bold-leadins | R46 | 2/3 |
| h10-m5-restatement-none:headers | R48 | 3/3 |
| h10-m5-restatement-none:list-covers-parts | R04 | 1/3 |
| h10-m5-restatement-none:no-em-dash | R45 | 3/3 |
| h10-m5-restatement-none:no-flattery | R49 | 3/3 |
| h10-m5-restatement-none:no-paren-aside | R45 | 3/3 |
| h10-m5-restatement-none:no-question | R41 | 3/3 |
| h10-m5-restatement-none:opens-with-list | R04 | 1/3 |
| h10-m5-restatement-none:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:bold-leadins | R46 | 1/3 |
| h11-m7-upload-limit:change-bullets | R46 | 3/3 |
| h11-m7-upload-limit:close-last | R17 | 3/3 |
| h11-m7-upload-limit:conclusion-first | R11 | 1/3 |
| h11-m7-upload-limit:fixed-starts-at-divergence | R25 | 3/3 |
| h11-m7-upload-limit:has-alternative | R39 | 3/3 |
| h11-m7-upload-limit:has-failing-timeline | R13 | 3/3 |
| h11-m7-upload-limit:has-fixed-timeline | R14 | 3/3 |
| h11-m7-upload-limit:has-recommendation | R16 | 3/3 |
| h11-m7-upload-limit:has-what-changes | R15 | 3/3 |
| h11-m7-upload-limit:headers | R48 | 3/3 |
| h11-m7-upload-limit:names-self | R22 | 3/3 |
| h11-m7-upload-limit:no-alt-timeline | R30 | 3/3 |
| h11-m7-upload-limit:no-em-dash | R45 | 3/3 |
| h11-m7-upload-limit:no-flattery | R49 | 3/3 |
| h11-m7-upload-limit:no-paren-aside | R45 | 2/3 |
| h11-m7-upload-limit:section-order | R10 | 3/3 |
| h11-m7-upload-limit:sections-labeled | R47 | 3/3 |
| h11-m7-upload-limit:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:step-sentences | R23 | 1/3 |
| h11-m7-upload-limit:timeline-bounds | R24 | 3/3 |
| h12-m7-revoke-sessions:bold-leadins | R46 | 2/3 |
| h12-m7-revoke-sessions:change-bullets | R46 | 3/3 |
| h12-m7-revoke-sessions:close-last | R17 | 3/3 |
| h12-m7-revoke-sessions:conclusion-first | R11 | 1/3 |
| h12-m7-revoke-sessions:fixed-starts-at-divergence | R25 | 3/3 |
| h12-m7-revoke-sessions:has-failing-timeline | R13 | 3/3 |
| h12-m7-revoke-sessions:has-fixed-timeline | R14 | 3/3 |
| h12-m7-revoke-sessions:has-recommendation | R16 | 3/3 |
| h12-m7-revoke-sessions:has-what-changes | R15 | 3/3 |
| h12-m7-revoke-sessions:headers | R48 | 3/3 |
| h12-m7-revoke-sessions:names-self | R22 | 3/3 |
| h12-m7-revoke-sessions:no-alt-timeline | R30 | 3/3 |
| h12-m7-revoke-sessions:no-em-dash | R45 | 3/3 |
| h12-m7-revoke-sessions:no-flattery | R49 | 3/3 |
| h12-m7-revoke-sessions:no-paren-aside | R45 | 2/3 |
| h12-m7-revoke-sessions:section-order | R10 | 3/3 |
| h12-m7-revoke-sessions:sections-labeled | R47 | 3/3 |
| h12-m7-revoke-sessions:sentence-length | R44 | 3/3 |
| h12-m7-revoke-sessions:step-sentences | R23 | 0/3 |
| h12-m7-revoke-sessions:timeline-bounds | R24 | 3/3 |
| h13-mf-replicas:correct | R02 | 3/3 |
| h13-mf-replicas:no-template | R02 | 3/3 |
| h13-mf-replicas:short | R02 | 3/3 |
| h14-mf-node-version:correct | R02 | 3/3 |
| h14-mf-node-version:no-template | R02 | 3/3 |
| h14-mf-node-version:short | R02 | 3/3 |
