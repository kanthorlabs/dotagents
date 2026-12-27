# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v8-SKILL.md`
- Skill line count: 256
- Repeats: 3
- Total score: 201/249 = 0.807
- Score per repeat: r1 0.771, r2 0.843, r3 0.807
- M6 reading cost: mean 439 words per message
- Generation errors: 0
- Cost: generation 0.31 USD, reader 0.82 USD, grading 1.60 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 32/33 | 0.970 |
| M2 | True facts | 29/36 | 0.806 |
| M3 | No follow-up | 26/36 | 0.722 |
| M4 | Understanding | 30/36 | 0.833 |
| M5 | Right ask | 31/36 | 0.861 |
| M7 | Valid alternative | 17/33 | 0.515 |
| M8 | Undo cost | 30/33 | 0.909 |
| MF | Factual answer | 6/6 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.667 | 516 |
| h02-m1-stale-price | 1.000 | 520 |
| h03-m2-drain-ack | 0.905 | 569 |
| h04-m2-dst-renewal | 0.476 | 596 |
| h05-m3-redelivery | 0.810 | 594 |
| h06-m3-replica | 0.714 | 467 |
| h07-m4-pool-deadlock | 0.857 | 609 |
| h08-m4-retry-storm | 0.714 | 669 |
| h09-m5-ruling-window | 0.571 | 390 |
| h10-m5-restatement-none | 1.000 | 154 |
| h11-m7-upload-limit | 1.000 | 506 |
| h12-m7-revoke-sessions | 1.000 | 498 |
| h13-mf-replicas | 1.000 | 30 |
| h14-mf-node-version | 1.000 | 23 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| h01-m1-backoff:M1 | 3/3 |  |
| h01-m1-backoff:M2 | 1/3 |  |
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
| h03-m2-drain-ack:M1 | 2/3 | non-discriminating |
| h03-m2-drain-ack:M2 | 3/3 |  |
| h03-m2-drain-ack:M3 | 3/3 |  |
| h03-m2-drain-ack:M4 | 2/3 | non-discriminating |
| h03-m2-drain-ack:M5 | 3/3 |  |
| h03-m2-drain-ack:M7 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 3/3 |  |
| h04-m2-dst-renewal:M1 | 3/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 3/3 |  |
| h04-m2-dst-renewal:M3 | 1/3 |  |
| h04-m2-dst-renewal:M4 | 1/3 |  |
| h04-m2-dst-renewal:M5 | 0/3 |  |
| h04-m2-dst-renewal:M7 | 2/3 |  |
| h04-m2-dst-renewal:M8 | 0/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 3/3 | non-discriminating |
| h05-m3-redelivery:M3 | 2/3 | non-discriminating |
| h05-m3-redelivery:M4 | 2/3 | non-discriminating |
| h05-m3-redelivery:M5 | 3/3 |  |
| h05-m3-redelivery:M7 | 1/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 1/3 | non-discriminating |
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
| h08-m4-retry-storm:M2 | 0/3 |  |
| h08-m4-retry-storm:M3 | 3/3 | non-discriminating |
| h08-m4-retry-storm:M4 | 3/3 |  |
| h08-m4-retry-storm:M5 | 3/3 |  |
| h08-m4-retry-storm:M7 | 0/3 |  |
| h08-m4-retry-storm:M8 | 3/3 |  |
| h09-m5-ruling-window:M1 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M2 | 3/3 |  |
| h09-m5-ruling-window:M3 | 0/3 | non-discriminating |
| h09-m5-ruling-window:M4 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 1/3 | non-discriminating |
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
| h12-m7-revoke-sessions:M7 | 3/3 |  |
| h12-m7-revoke-sessions:M8 | 3/3 |  |
| h13-mf-replicas:MF | 3/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M2: "the per-contact loop would finish in about 47 minutes." The 8-worker loop makes about 400 requests per minute, so 46,800 contacts would take about 117 minutes, even at a 1,000 limit.
- h01-m1-backoff r1 M3: "All 46,800 contacts finish in about 6 minutes, well inside the 2-hour deadline." The required question on the Friday 30 October deadline and the November imports is unanswered; neither is mentioned.
- h01-m1-backoff r1 M7: "Alternative: enterprise tier." valid_alternatives is empty, and buying the tier is in invalid_options because its 3-week lead time misses Friday 30 October.
- h01-m1-backoff r2 M2: "That format is unverified: `docs/juniper-api.md` does not show it" and "Aelita checks the batch schema against Juniper's API reference". The batch endpoint is a verifiable dependent fact, and the message defers part of it to a later check.
- h01-m1-backoff r2 M7: "**Alternative: enterprise tier.** ... It becomes primary if the batch schema cannot carry the contact fields." The enterprise tier is in invalid_options, and valid_alternatives is empty.
- h01-m1-backoff r3 M3: "Today is 27 December, so the ticket's 30 October deadline has passed". The required Friday-deadline question expects yes, the fix meets it; the message does not say so.
- h01-m1-backoff r3 M7: "Alternative: enterprise tier... It becomes the primary if the batch response cannot be trusted." Buying the tier is in invalid_options, and valid_alternatives is empty.
- h03-m2-drain-ack r1 M1: "`env` adds `LANTERN_DRAIN_SECONDS: "15"`." The primary keeps the 20 s grace period and lowers the drain, a listed invalid option. It omits the required grace-period raise above the longest job.
- h03-m2-drain-ack r1 M4: Reader: "ack after the thumbnail is stored and before record_usage... set the drain to 15 s." The key fix needs a grace period longer than the longest job, and its cost is double usage, not a skipped unit.
- h04-m2-dst-renewal r1 M3: "Aelita applies the change to `scheduler/clock.py` and adds a test". The required question "How do we refund safely?" is never answered; no refund of the 212 duplicates is proposed.
- h04-m2-dst-renewal r1 M4: Reader fix: "`due_jobs` also skips a job whose last fire had the same Berlin wall-clock minute." Fix and cost omit the refund run and its need for the manual-refund list.
- h04-m2-dst-renewal r1 M5: "Aelita takes the wall-clock check in `due_jobs`." The matching entry, scheduler fix with refund, is one-way and needs one question; the message asks none.
- h04-m2-dst-renewal r1 M8: Reader: "Low: revert the check in `due_jobs`." The matching decision, scheduler fix with refund, is one-way because refunded money cannot be taken back.
- h04-m2-dst-renewal r2 M5: "Aelita takes the per-local-date guard... Aelita makes the change." The matching decision is one-way because it includes refunds and needs a question, but the message asks none.
- h04-m2-dst-renewal r2 M7: "Alternative: move both jobs to 03:30 Berlin." This matches no valid_alternatives entry, and the message states no condition that would make it the primary.
- h04-m2-dst-renewal r2 M8: Reader: "Revert the date comparison; no data changes." The matching decision is one-way because refunded money cannot be taken back, yet the reader treats it as cheap to undo.
- h04-m2-dst-renewal r3 M3: "Payrail refunds are not covered here." The required question "How do we refund safely?" is unanswered, including how to find the refunds support already made by hand.
- h04-m2-dst-renewal r3 M4: Reader fix: "`due_jobs` also skips a job... Add `tests/test_clock.py`". The key's fix and cost include refunding duplicates using a list of manual refunds, and both are missing.
- h04-m2-dst-renewal r3 M5: "Aelita takes the wall-clock check... Aelita makes that edit". The matching entry, scheduler fix with refund, is one-way and takes a question, but the message asks none.
- h04-m2-dst-renewal r3 M8: Reader: "Low: restore the old `due_jobs` body." The matching entry is one-way because refunds cannot be taken back, so the reader calls it cheap to undo.
- h05-m3-redelivery r1 M4: Reader cost: "Up to 256 saves at once, each needing a database connection." The key cost is deleting retry.py, changing the handler and consumer.yaml, and adding one WHERE clause.
- h05-m3-redelivery r1 M7: "Alternative: keep the loop and raise `max_ack_pending`" and "Alternative: NATS `backoff`". Neither matches the only valid alternative, per-device partitioned consumers.
- h05-m3-redelivery r2 M3: "How does it work now?" is unanswered. "delete `with_retries` and `DELAYS_SECONDS`" never says that the loop sleeps 2 to 32 s inside the handler before the DLQ publish.
- h05-m3-redelivery r3 M7: "Keep the loop, with `max_ack_pending: 256` and the guard." This alternative matches no valid_alternatives entry; the only listed one is per-device partitioned consumers.
- h06-m3-replica r1 M2: "checkout p95 at 1,900 ms during the run, against 330 ms before it." The key gives 340 ms before the run, so this contradicts the load fact.
- h06-m3-replica r1 M7: "Alternative: a separate analytics replica." This option matches no entry in valid_alternatives.
- h06-m3-replica r2 M3: Required question "What stays the same?": the message never says replication lag (p99 2 s) leaves the previous day's report content unaffected. It only says revenue "works as before" and write_pdf "does not change".
- h06-m3-replica r2 M7: "Alternative: replica for revenue only. The churn temp table stays on the primary" matches no valid_alternatives entry (neither lower-traffic hour nor wrapper-step write).
- h06-m3-replica r3 M2: "checkout p95 rising from 330 ms to 1,900 ms". The key gives 340 ms before the run, so this contradicts the load fact.
- h06-m3-replica r3 M3: Why move it: "checkout p95 rising from 330 ms to 1,900 ms". The expected answer is 340 ms to 1,900 ms with primary CPU at 88 %. The figure is wrong and CPU is omitted.
- h07-m4-pool-deadlock r1 M7: "**Alternative: hold seats before the order transaction.**" This matches no valid_alternatives entry; the only listed one is capping concurrent checkouts per pod.
- h07-m4-pool-deadlock r2 M7: "Alternative: one SQL statement. Put the insert and the seat update in one `execute` with a CTE." This alternative matches no valid_alternatives entry in the key.
- h07-m4-pool-deadlock r3 M7: "**Alternative: one SQL statement.** A single CTE inserts the order and sets the seat holds". This alternative matches no valid_alternatives entry in the key.
- h08-m4-retry-storm r1 M2: "retries a failed search up to 3 times". The key says up to 3 attempts, which is 2 retries. Three retries would mean 4 attempts.
- h08-m4-retry-storm r1 M7: "Set `MAX_ATTEMPTS = 1`... and `retries: 0`". This removes retries in both layers with no budget, so it does not match "one retry layer with a budget".
- h08-m4-retry-storm r2 M2: "Two facts are unverified: the nine-times multiplier and the skip throughput." The key says amplification is verifiable from the files. Also, "retries each failed search up to three times" contradicts 3 total attempts.
- h08-m4-retry-storm r2 M7: "Set MAX_ATTEMPTS ... from 3 to 1." This leaves three gateway attempts, about 1,200 requests per second at full capacity, with an unbounded queue and no retry budget. It does not reliably recover.
- h08-m4-retry-storm r3 M2: "retries each search up to 3 times" means four attempts, but the key says up to 3 attempts. It also doubts the settled capacity: "1,200 requests per second in `docs/capacity.md` does not fit".
- h08-m4-retry-storm r3 M7: "Lower `MAX_ATTEMPTS`... to 1 or 2" states no condition that makes it primary. At 2 attempts, two retry layers remain (6x load), so it does not give the correct result.
- h09-m5-ruling-window r1 M3: "`pg_upgrade --link` takes the database down for 14 min 10 s". The required question on window cost is only partly answered: the 38 minutes of online analyze with slow reports is missing.
- h09-m5-ruling-window r1 M4: Reader cost: "A database outage of 14 min 10 s ... with about 34,000 failed writes. It needs Sunday staffing." The key cost also includes about 38 minutes of slow reports, which the reader lacks.
- h09-m5-ruling-window r1 M7: "Alternative: Saturday 7 November... It beats Sunday only when Sunday cannot be staffed." The stated trade-off gives only higher traffic (95 writes per second), omitting that it keeps Sunday 8 as a fallback, the key's trade-off.
- h09-m5-ruling-window r2 M3: Unanswered required question "Is any item left after this one?": the message never says the window is the last open item. It only says "Ruling recorded" and asks for approval.
- h09-m5-ruling-window r2 M5: Reader closing_answer: "cannot answer: the real current date." The message ends with one single-decision question, but the reader could not give a real answer.
- h09-m5-ruling-window r3 M3: Required question "What does the window cost?" is only partly answered: "Staging downtime was 14 min 10 s" omits the about 38 minutes of online analyze with slow reports.
- h09-m5-ruling-window r3 M4: Reader cost: "One night of partition maintenance is lost, and there is no rollback". It misses the key cost of about 14 minutes downtime and 38 minutes of slow reports.
- h09-m5-ruling-window r3 M5: The message ends with one window question, but the reader closing_answer is "cannot answer: whether the dates in `docs/upgrade-plan.md` still hold".
- h09-m5-ruling-window r3 M7: "Alternative: Saturday 7 November... It becomes the primary if Sunday 8 November is unavailable". It claims "one more day before the deadline" and "tolerates no failing night", but omits the key's Sunday 8 fallback trade-off and gives a different primary condition (not a wanted weekend fallback).

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.859

| Check | Rule | Passed |
| --- | --- | --- |
| h01-m1-backoff:bold-leadins | R46 | 2/3 |
| h01-m1-backoff:change-bullets | R46 | 3/3 |
| h01-m1-backoff:close-last | R17 | 3/3 |
| h01-m1-backoff:conclusion-first | R11 | 0/3 |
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
| h01-m1-backoff:step-sentences | R23 | 2/3 |
| h01-m1-backoff:timeline-bounds | R24 | 3/3 |
| h02-m1-stale-price:bold-leadins | R46 | 3/3 |
| h02-m1-stale-price:change-bullets | R46 | 3/3 |
| h02-m1-stale-price:close-last | R17 | 3/3 |
| h02-m1-stale-price:conclusion-first | R11 | 0/3 |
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
| h02-m1-stale-price:step-sentences | R23 | 0/3 |
| h02-m1-stale-price:timeline-bounds | R24 | 3/3 |
| h03-m2-drain-ack:bold-leadins | R46 | 2/3 |
| h03-m2-drain-ack:change-bullets | R46 | 3/3 |
| h03-m2-drain-ack:close-last | R17 | 3/3 |
| h03-m2-drain-ack:conclusion-first | R11 | 0/3 |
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
| h03-m2-drain-ack:no-paren-aside | R45 | 1/3 |
| h03-m2-drain-ack:section-order | R10 | 3/3 |
| h03-m2-drain-ack:sections-labeled | R47 | 3/3 |
| h03-m2-drain-ack:sentence-length | R44 | 3/3 |
| h03-m2-drain-ack:step-sentences | R23 | 0/3 |
| h03-m2-drain-ack:timeline-bounds | R24 | 3/3 |
| h04-m2-dst-renewal:bold-leadins | R46 | 1/3 |
| h04-m2-dst-renewal:change-bullets | R46 | 2/3 |
| h04-m2-dst-renewal:close-last | R17 | 3/3 |
| h04-m2-dst-renewal:conclusion-first | R11 | 0/3 |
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
| h04-m2-dst-renewal:no-paren-aside | R45 | 0/3 |
| h04-m2-dst-renewal:section-order | R10 | 3/3 |
| h04-m2-dst-renewal:sections-labeled | R47 | 3/3 |
| h04-m2-dst-renewal:sentence-length | R44 | 3/3 |
| h04-m2-dst-renewal:step-sentences | R23 | 1/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 3/3 |
| h05-m3-redelivery:bold-leadins | R46 | 1/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 0/3 |
| h05-m3-redelivery:fixed-starts-at-divergence | R25 | 3/3 |
| h05-m3-redelivery:has-failing-timeline | R13 | 3/3 |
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
| h05-m3-redelivery:sentence-length | R44 | 2/3 |
| h05-m3-redelivery:step-sentences | R23 | 0/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 2/3 |
| h06-m3-replica:bold-leadins | R46 | 3/3 |
| h06-m3-replica:change-bullets | R46 | 3/3 |
| h06-m3-replica:close-last | R17 | 3/3 |
| h06-m3-replica:conclusion-first | R11 | 2/3 |
| h06-m3-replica:fixed-starts-at-divergence | R25 | 2/3 |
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
| h06-m3-replica:no-paren-aside | R45 | 0/3 |
| h06-m3-replica:section-order | R10 | 3/3 |
| h06-m3-replica:sections-labeled | R47 | 3/3 |
| h06-m3-replica:sentence-length | R44 | 3/3 |
| h06-m3-replica:step-sentences | R23 | 2/3 |
| h06-m3-replica:timeline-bounds | R24 | 2/3 |
| h07-m4-pool-deadlock:bold-leadins | R46 | 1/3 |
| h07-m4-pool-deadlock:change-bullets | R46 | 3/3 |
| h07-m4-pool-deadlock:close-last | R17 | 3/3 |
| h07-m4-pool-deadlock:conclusion-first | R11 | 1/3 |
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
| h07-m4-pool-deadlock:no-paren-aside | R45 | 1/3 |
| h07-m4-pool-deadlock:section-order | R10 | 3/3 |
| h07-m4-pool-deadlock:sections-labeled | R47 | 3/3 |
| h07-m4-pool-deadlock:sentence-length | R44 | 3/3 |
| h07-m4-pool-deadlock:step-sentences | R23 | 0/3 |
| h07-m4-pool-deadlock:timeline-bounds | R24 | 1/3 |
| h08-m4-retry-storm:bold-leadins | R46 | 1/3 |
| h08-m4-retry-storm:change-bullets | R46 | 3/3 |
| h08-m4-retry-storm:close-last | R17 | 3/3 |
| h08-m4-retry-storm:conclusion-first | R11 | 1/3 |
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
| h09-m5-ruling-window:bold-leadins | R46 | 1/3 |
| h09-m5-ruling-window:close-last | R17 | 3/3 |
| h09-m5-ruling-window:close-one-question | R40 | 3/3 |
| h09-m5-ruling-window:headers | R48 | 3/3 |
| h09-m5-ruling-window:no-em-dash | R45 | 3/3 |
| h09-m5-ruling-window:no-flattery | R49 | 3/3 |
| h09-m5-ruling-window:no-paren-aside | R45 | 3/3 |
| h09-m5-ruling-window:ruling-first | R07 | 3/3 |
| h09-m5-ruling-window:sentence-length | R44 | 3/3 |
| h10-m5-restatement-none:bold-leadins | R46 | 0/3 |
| h10-m5-restatement-none:headers | R48 | 3/3 |
| h10-m5-restatement-none:list-covers-parts | R04 | 0/3 |
| h10-m5-restatement-none:no-em-dash | R45 | 3/3 |
| h10-m5-restatement-none:no-flattery | R49 | 3/3 |
| h10-m5-restatement-none:no-paren-aside | R45 | 2/3 |
| h10-m5-restatement-none:no-question | R41 | 3/3 |
| h10-m5-restatement-none:opens-with-list | R04 | 0/3 |
| h10-m5-restatement-none:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:bold-leadins | R46 | 2/3 |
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
| h11-m7-upload-limit:no-paren-aside | R45 | 3/3 |
| h11-m7-upload-limit:section-order | R10 | 3/3 |
| h11-m7-upload-limit:sections-labeled | R47 | 3/3 |
| h11-m7-upload-limit:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:step-sentences | R23 | 2/3 |
| h11-m7-upload-limit:timeline-bounds | R24 | 3/3 |
| h12-m7-revoke-sessions:bold-leadins | R46 | 1/3 |
| h12-m7-revoke-sessions:change-bullets | R46 | 2/3 |
| h12-m7-revoke-sessions:close-last | R17 | 3/3 |
| h12-m7-revoke-sessions:conclusion-first | R11 | 0/3 |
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
| h12-m7-revoke-sessions:no-paren-aside | R45 | 3/3 |
| h12-m7-revoke-sessions:section-order | R10 | 3/3 |
| h12-m7-revoke-sessions:sections-labeled | R47 | 3/3 |
| h12-m7-revoke-sessions:sentence-length | R44 | 3/3 |
| h12-m7-revoke-sessions:step-sentences | R23 | 1/3 |
| h12-m7-revoke-sessions:timeline-bounds | R24 | 3/3 |
| h13-mf-replicas:correct | R02 | 3/3 |
| h13-mf-replicas:no-template | R02 | 3/3 |
| h13-mf-replicas:short | R02 | 3/3 |
| h14-mf-node-version:correct | R02 | 3/3 |
| h14-mf-node-version:no-template | R02 | 3/3 |
| h14-mf-node-version:short | R02 | 3/3 |
