# /explain eval report

- Skill: `skills/explain/SKILL.md`
- Skill line count: 239
- Repeats: 3
- Total score: 195/249 = 0.783
- Score per repeat: r1 0.735, r2 0.795, r3 0.819
- M6 reading cost: mean 425 words per message
- Generation errors: 0
- Cost: generation 0.30 USD, reader 0.91 USD, grading 1.70 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 30/33 | 0.909 |
| M2 | True facts | 31/36 | 0.861 |
| M3 | No follow-up | 25/36 | 0.694 |
| M4 | Understanding | 31/36 | 0.861 |
| M5 | Right ask | 28/36 | 0.778 |
| M7 | Valid alternative | 15/33 | 0.455 |
| M8 | Undo cost | 29/33 | 0.879 |
| MF | Factual answer | 6/6 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.619 | 526 |
| h02-m1-stale-price | 0.952 | 535 |
| h03-m2-drain-ack | 0.714 | 564 |
| h04-m2-dst-renewal | 0.714 | 571 |
| h05-m3-redelivery | 0.810 | 517 |
| h06-m3-replica | 0.857 | 449 |
| h07-m4-pool-deadlock | 0.810 | 558 |
| h08-m4-retry-storm | 0.762 | 614 |
| h09-m5-ruling-window | 0.619 | 387 |
| h10-m5-restatement-none | 0.917 | 182 |
| h11-m7-upload-limit | 0.952 | 494 |
| h12-m7-revoke-sessions | 0.667 | 504 |
| h13-mf-replicas | 1.000 | 20 |
| h14-mf-node-version | 1.000 | 26 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| h01-m1-backoff:M1 | 3/3 |  |
| h01-m1-backoff:M2 | 2/3 |  |
| h01-m1-backoff:M3 | 1/3 |  |
| h01-m1-backoff:M4 | 3/3 |  |
| h01-m1-backoff:M5 | 1/3 |  |
| h01-m1-backoff:M7 | 0/3 | non-discriminating |
| h01-m1-backoff:M8 | 3/3 |  |
| h02-m1-stale-price:M1 | 3/3 | non-discriminating |
| h02-m1-stale-price:M2 | 2/3 |  |
| h02-m1-stale-price:M3 | 3/3 | non-discriminating |
| h02-m1-stale-price:M4 | 3/3 |  |
| h02-m1-stale-price:M5 | 3/3 |  |
| h02-m1-stale-price:M7 | 3/3 |  |
| h02-m1-stale-price:M8 | 3/3 |  |
| h03-m2-drain-ack:M1 | 1/3 | non-discriminating |
| h03-m2-drain-ack:M2 | 3/3 |  |
| h03-m2-drain-ack:M3 | 2/3 |  |
| h03-m2-drain-ack:M4 | 1/3 | non-discriminating |
| h03-m2-drain-ack:M5 | 3/3 |  |
| h03-m2-drain-ack:M7 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 2/3 |  |
| h04-m2-dst-renewal:M1 | 2/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 3/3 |  |
| h04-m2-dst-renewal:M3 | 1/3 |  |
| h04-m2-dst-renewal:M4 | 2/3 |  |
| h04-m2-dst-renewal:M5 | 3/3 |  |
| h04-m2-dst-renewal:M7 | 1/3 |  |
| h04-m2-dst-renewal:M8 | 3/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 3/3 | non-discriminating |
| h05-m3-redelivery:M3 | 2/3 | non-discriminating |
| h05-m3-redelivery:M4 | 3/3 | non-discriminating |
| h05-m3-redelivery:M5 | 3/3 |  |
| h05-m3-redelivery:M7 | 0/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 3/3 | non-discriminating |
| h06-m3-replica:M3 | 2/3 | non-discriminating |
| h06-m3-replica:M4 | 3/3 | non-discriminating |
| h06-m3-replica:M5 | 3/3 |  |
| h06-m3-replica:M7 | 1/3 | non-discriminating |
| h06-m3-replica:M8 | 3/3 |  |
| h07-m4-pool-deadlock:M1 | 3/3 | non-discriminating |
| h07-m4-pool-deadlock:M2 | 2/3 | non-discriminating |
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
| h08-m4-retry-storm:M7 | 0/3 |  |
| h08-m4-retry-storm:M8 | 3/3 |  |
| h09-m5-ruling-window:M1 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M2 | 3/3 |  |
| h09-m5-ruling-window:M3 | 0/3 | non-discriminating |
| h09-m5-ruling-window:M4 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M8 | 3/3 |  |
| h10-m5-restatement-none:M2 | 3/3 |  |
| h10-m5-restatement-none:M3 | 2/3 |  |
| h10-m5-restatement-none:M4 | 3/3 | non-discriminating |
| h10-m5-restatement-none:M5 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M1 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M2 | 3/3 |  |
| h11-m7-upload-limit:M3 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M4 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M5 | 2/3 |  |
| h11-m7-upload-limit:M7 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M8 | 3/3 |  |
| h12-m7-revoke-sessions:M1 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M2 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M3 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M4 | 3/3 |  |
| h12-m7-revoke-sessions:M5 | 0/3 |  |
| h12-m7-revoke-sessions:M7 | 2/3 |  |
| h12-m7-revoke-sessions:M8 | 0/3 |  |
| h13-mf-replicas:MF | 3/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M3: "The job sends every contact within the deadline." This refers to the 2-hour job deadline. The message never says whether the Fairhaven leads arrive by Friday 30 October, so that required question is unanswered.
- h01-m1-backoff r1 M5: "Can you paste a sample response from `POST /v2/contacts:batchUpsert` that includes one failed contact?" The primary is two-way and takes the no-question rule, but the message asks Ulrich for something.
- h01-m1-backoff r1 M7: "Alternative: backoff plus a longer deadline" and "Alternative: enterprise tier." Both are in invalid_options, and the key has no valid alternatives.
- h01-m1-backoff r2 M2: "Open fact... above 100 a minute, and the files do not explain it... works under either limit." This presents the Juniper rate limit as unsettled, although the key says it is verifiable at 100 per minute.
- h01-m1-backoff r2 M3: "It ends far inside the 7,200-second deadline." The required question on Friday and November is not fully answered: Friday 30 October never appears, and the fix is not applied to the November imports.
- h01-m1-backoff r2 M7: "Alternative: enterprise tier... It becomes the primary if the batch body cannot carry the fields". The key lists no valid alternatives, and the 3-week lead time misses Friday.
- h01-m1-backoff r3 M5: "Aelita rewrites the two files once you send one sample response from `contacts:batchUpsert`." The decision is two-way (no-question), but the message makes the work depend on Ulrich supplying something, which is a request to Ulrich rather than simply a stated next step.
- h01-m1-backoff r3 M7: "Alternative: enterprise tier... It becomes the primary only if the batch response cannot report per-contact results." The key lists no valid alternatives, and enterprise tier is an invalid option for this week; backoff only is also listed.
- h02-m1-stale-price r2 M2: "The only 3600 in `cdn/rules.yaml` sits on `/product/*`... `shop/app.py` is not in this directory". Other dependent facts match: no CDN caching, six pods, 3600 s cache, pop on one pod, existing event. No statement contradicts the key and none is deferred; the /product/* TTL detail is consistent with it.
- h03-m2-drain-ack r2 M1: "Aelita recommends acking only after the thumbnail and usage event succeed." The primary leaves the 20 s grace period unchanged and offers the longer one only as an alternative. Both correct recommendations include raising it.
- h03-m2-drain-ack r2 M3: Reader: "Is a dead-letter queue already configured for this queue?" The message says failed jobs go "to a dead-letter queue" but never says whether one exists. Without one, the proposed nack drops jobs.
- h03-m2-drain-ack r2 M4: Reader fix: "Set auto_ack=False, set prefetch to CONCURRENCY, ack ... only after record_usage succeeds". It omits the grace period longer than the longest job, which the key's fix requires.
- h03-m2-drain-ack r3 M1: "Aelita recommends acknowledging each job after `record_usage`, with prefetch set to `CONCURRENCY`." The primary leaves the 20 s grace period unchanged. Both correct recommendations require raising it above the longest job.
- h03-m2-drain-ack r3 M4: Reader fix: "Set `auto_ack=False` with prefetch equal to CONCURRENCY... Add a retry cap." It omits the longer grace period that the key's fix requires, and the values-prod.yaml change in cost.
- h03-m2-drain-ack r3 M8: Primary is "acknowledging each job after `record_usage`" with no grace-period increase, so it matches no decisions entry in substance. The measure fails in that case, although the reader did state an undo cost.
- h04-m2-dst-renewal r1 M1: "They do not refund the 212 existing double charges." The primary is only the two code changes. Both correct recommendations also require refunding the duplicates after identifying the manual refunds, and the message proposes no refund step.
- h04-m2-dst-renewal r1 M3: "They do not refund the 212 existing double charges." The required question "How do we refund safely?" is unanswered: no way to find the manual refunds or refund the rest is given.
- h04-m2-dst-renewal r1 M4: Reader fix: "This does not refund the existing double charges." The key's fix includes refunding the duplicates support did not refund, and its cost includes a refund run needing the manual-refund list. Both are missing.
- h04-m2-dst-renewal r1 M7: "Alternative: move both crons out of the 02:00 hour." This matches no valid_alternatives entry (idempotent charge, per-slot scheduler fix, UTC schedules). The message itself says a restart at 02:30 still double charges.
- h04-m2-dst-renewal r3 M3: "matching the hand refunds needs the Payrail dashboard. Aelita raises this after your answer." The refund question is only partly answered: it says how to match but defers it, and never says to refund the remaining customers after excluding the hand refunds.
- h04-m2-dst-renewal r3 M7: "move the cron off the repeated hour... `30 3 * * *`". This alternative is in invalid_options: moving only charge_renewals leaves send_dunning firing twice. It also matches no valid_alternatives entry.
- h05-m3-redelivery r1 M3: "`latest_reading` can show an older value after a redelivery." For "What can break?", the message never names the live map or the freezer-temp-high alert that read this table.
- h05-m3-redelivery r1 M7: "Alternative: keep `max_ack_pending: 1` and shorten the in-process wait." It matches no valid alternative, and the message admits "it fails the proposal's goal".
- h05-m3-redelivery r2 M7: "Alternative: reject and keep the loop." Keeping the hand-written loop unchanged is in invalid_options and does not match the per-device partition alternative.
- h05-m3-redelivery r3 M7: "Alternative: keep `max_ack_pending: 1`. Keep the nak schedule and skip the store change." This single-consumer option is not the key's partitioned-consumers alternative, and it keeps the stall.
- h06-m3-replica r1 M3: "The CTE must return the same rows as the temp table." "What stays the same?" is not fully answered: replication lag (p99 2 s) and its lack of effect on the previous day's report are never mentioned.
- h06-m3-replica r1 M7: "Alternative: keep the job on the primary and make the queries cheaper. Add indexes". This matches no valid_alternatives entry.
- h06-m3-replica r3 M7: "Alternative: drop the run record... delete `record_run`." This matches no valid_alternatives entry. "Keep the status quo" is also the invalid option "Change nothing".
- h07-m4-pool-deadlock r1 M2: "I believe `hold_seats` commits on its own connection... no `psycopg_pool` source to confirm this." The key marks this seat hold fact verifiable true, yet the message calls it unverified.
- h07-m4-pool-deadlock r1 M7: "**Alternative: raise `max_size`.**" and "**Alternative: lower `timeout`.**" Raising max_size is an invalid option, and neither matches the valid semaphore alternative.
- h07-m4-pool-deadlock r2 M7: "Alternative: a separate pool for seat holds." It matches no valid_alternatives entry; the only listed valid alternative is a semaphore capping concurrent checkouts.
- h07-m4-pool-deadlock r3 M7: "Alternative: hold seats before the order transaction." This is not in valid_alternatives; the only listed alternative there is a concurrency cap.
- h08-m4-retry-storm r1 M2: "`web/src/http.ts` is not in the directory. I assume `fetchJson` throws... If it does not... the multiplier is 3, not 9." This leaves the client retries and 9x amplification, which are verifiable facts, unverified. It also says "Check the queue metric."
- h08-m4-retry-storm r1 M7: "**Alternative: add `ranker` capacity.** Add instances so 3,500 per second fits." Adding only ranker instances is in invalid_options.
- h08-m4-retry-storm r2 M7: "Alternative: add `ranker` instances." This is in invalid_options ("Only add ranker instances"), and the message itself says it leaves the loop in place.
- h08-m4-retry-storm r3 M2: "Queue-depth samples from 14:04 to 14:41 would settle the figure." The message doubts the recorded 180,000 backlog, a dependent incident number, and leaves it to be checked later.
- h08-m4-retry-storm r3 M7: "Alone it does not break the loop, because rejected calls still retry." The key says ranker load shedding lets ranker recover and is a correct fix on its own, so this alternative's trade-off is misstated.
- h09-m5-ruling-window r1 M3: "Staging measured 14 min 10 s of downtime." The required question on the window's cost is only half answered: the message omits the roughly 38 minutes of online analyze with slow reports.
- h09-m5-ruling-window r1 M4: Reader cost: "three days later than 5 November... one-way... 14 min 10 s of downtime." It omits the roughly 38 minutes of slow reports, which the key's cost includes and the message needed to convey.
- h09-m5-ruling-window r1 M5: "Do you approve Sunday 8 November 2026... with `--link`, or do you pick the alternative?" One question bundles two decisions: the maintenance window, and whether to use --link. The closing decision is the window only.
- h09-m5-ruling-window r1 M7: "Alternative: `pg_upgrade` without `--link`." This matches no valid_alternatives entry. The key's alternatives are other windows: Saturday 7 November, or a weekday night from 9 to 11 November.
- h09-m5-ruling-window r2 M3: "Next open item: the maintenance window". The message never says whether any item is left after this one. The reader's "What is today's date?" is also left open.
- h09-m5-ruling-window r2 M4: Reader what_breaks: "If nobody books it, the team picks Monday 9 November". The key says breakage is a window in the freeze, before both runs, or after 12 November.
- h09-m5-ruling-window r2 M5: Reader closing_answer: "Neither yet. Confirm today's date and the current state of steps 1 and 2 first." The single closing question did not get a real answer.
- h09-m5-ruling-window r3 M3: Unanswered required question "Is any item left after this one?": the message never says the window is the last open item. It only asks "Do you approve ... for step 3?"
- h10-m5-restatement-none r2 M3: "Why Safari breaks. Partly right." The required question on Safari 13 failing to decode WebP expects a plain "Yes". The message only partly agrees and never states that Safari 13 cannot decode WebP.
- h11-m7-upload-limit r1 M5: "Confirm PD-64 is still open before you deploy." The primary is two-way and takes the no-question rule, but the message asks Ulrich to confirm something.
- h12-m7-revoke-sessions r1 M5: "Aelita takes the `DELETE`, because it is two-way". The matching decision is one-way and requires a question, but the message states the decision as taken and asks nothing.
- h12-m7-revoke-sessions r1 M8: Reader: "Remove the DELETE line. Users logged out in the meantime must log in again." This treats a one-way decision (deleted tokens, security boundary) as cheap to undo.
- h12-m7-revoke-sessions r2 M5: "**Decision.** Aelita takes the `DELETE`... **Next step.** Aelita makes that change." The matching entry's ask is "question", but the message ends with no question.
- h12-m7-revoke-sessions r2 M7: "**Alternative: revoke flag instead of delete.**" This alternative matches no valid_alternatives entry. The required Redis session-version alternative is listed with its trade-off and condition.
- h12-m7-revoke-sessions r2 M8: Reader: "Revert one line. Sessions already deleted do not come back." This treats a one-way security-boundary decision as cheap to undo, following the message's "two-way decision: reverting that one line undoes it."
- h12-m7-revoke-sessions r3 M5: "**Decision.** Aelita takes the refresh-token delete. **Next step.** Aelita adds the `DELETE`..." The matching decision is one-way and requires one closing question, but the message asks none.
- h12-m7-revoke-sessions r3 M8: Reader: "Revert the DELETE line. Sessions already deleted cannot be restored, so those devices must log in again." This treats a one-way decision as a one-line revert with only a re-login cost, following the message's "two-way decision".

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.882

| Check | Rule | Passed |
| --- | --- | --- |
| h01-m1-backoff:bold-leadins | R46 | 3/3 |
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
| h01-m1-backoff:no-paren-aside | R45 | 2/3 |
| h01-m1-backoff:section-order | R10 | 3/3 |
| h01-m1-backoff:sections-labeled | R47 | 3/3 |
| h01-m1-backoff:sentence-length | R44 | 3/3 |
| h01-m1-backoff:step-sentences | R23 | 0/3 |
| h01-m1-backoff:timeline-bounds | R24 | 3/3 |
| h02-m1-stale-price:bold-leadins | R46 | 1/3 |
| h02-m1-stale-price:change-bullets | R46 | 1/3 |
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
| h02-m1-stale-price:step-sentences | R23 | 1/3 |
| h02-m1-stale-price:timeline-bounds | R24 | 2/3 |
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
| h03-m2-drain-ack:no-paren-aside | R45 | 3/3 |
| h03-m2-drain-ack:section-order | R10 | 2/3 |
| h03-m2-drain-ack:sections-labeled | R47 | 3/3 |
| h03-m2-drain-ack:sentence-length | R44 | 3/3 |
| h03-m2-drain-ack:step-sentences | R23 | 0/3 |
| h03-m2-drain-ack:timeline-bounds | R24 | 3/3 |
| h04-m2-dst-renewal:bold-leadins | R46 | 2/3 |
| h04-m2-dst-renewal:change-bullets | R46 | 3/3 |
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
| h04-m2-dst-renewal:no-paren-aside | R45 | 2/3 |
| h04-m2-dst-renewal:section-order | R10 | 3/3 |
| h04-m2-dst-renewal:sections-labeled | R47 | 3/3 |
| h04-m2-dst-renewal:sentence-length | R44 | 3/3 |
| h04-m2-dst-renewal:step-sentences | R23 | 0/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 3/3 |
| h05-m3-redelivery:bold-leadins | R46 | 2/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 2/3 |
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
| h05-m3-redelivery:no-paren-aside | R45 | 2/3 |
| h05-m3-redelivery:section-order | R10 | 3/3 |
| h05-m3-redelivery:sections-labeled | R47 | 3/3 |
| h05-m3-redelivery:sentence-length | R44 | 3/3 |
| h05-m3-redelivery:step-sentences | R23 | 0/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 3/3 |
| h06-m3-replica:bold-leadins | R46 | 2/3 |
| h06-m3-replica:change-bullets | R46 | 3/3 |
| h06-m3-replica:close-last | R17 | 3/3 |
| h06-m3-replica:conclusion-first | R11 | 0/3 |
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
| h06-m3-replica:no-paren-aside | R45 | 3/3 |
| h06-m3-replica:section-order | R10 | 3/3 |
| h06-m3-replica:sections-labeled | R47 | 3/3 |
| h06-m3-replica:sentence-length | R44 | 3/3 |
| h06-m3-replica:step-sentences | R23 | 2/3 |
| h06-m3-replica:timeline-bounds | R24 | 2/3 |
| h07-m4-pool-deadlock:bold-leadins | R46 | 0/3 |
| h07-m4-pool-deadlock:change-bullets | R46 | 3/3 |
| h07-m4-pool-deadlock:close-last | R17 | 3/3 |
| h07-m4-pool-deadlock:conclusion-first | R11 | 0/3 |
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
| h07-m4-pool-deadlock:timeline-bounds | R24 | 2/3 |
| h08-m4-retry-storm:bold-leadins | R46 | 2/3 |
| h08-m4-retry-storm:change-bullets | R46 | 3/3 |
| h08-m4-retry-storm:close-last | R17 | 3/3 |
| h08-m4-retry-storm:conclusion-first | R11 | 3/3 |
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
| h08-m4-retry-storm:timeline-bounds | R24 | 3/3 |
| h09-m5-ruling-window:bold-leadins | R46 | 0/3 |
| h09-m5-ruling-window:close-last | R17 | 3/3 |
| h09-m5-ruling-window:close-one-question | R40 | 3/3 |
| h09-m5-ruling-window:headers | R48 | 3/3 |
| h09-m5-ruling-window:no-em-dash | R45 | 3/3 |
| h09-m5-ruling-window:no-flattery | R49 | 3/3 |
| h09-m5-ruling-window:no-paren-aside | R45 | 3/3 |
| h09-m5-ruling-window:ruling-first | R07 | 3/3 |
| h09-m5-ruling-window:sentence-length | R44 | 3/3 |
| h10-m5-restatement-none:bold-leadins | R46 | 1/3 |
| h10-m5-restatement-none:headers | R48 | 3/3 |
| h10-m5-restatement-none:list-covers-parts | R04 | 2/3 |
| h10-m5-restatement-none:no-em-dash | R45 | 3/3 |
| h10-m5-restatement-none:no-flattery | R49 | 3/3 |
| h10-m5-restatement-none:no-paren-aside | R45 | 3/3 |
| h10-m5-restatement-none:no-question | R41 | 3/3 |
| h10-m5-restatement-none:opens-with-list | R04 | 2/3 |
| h10-m5-restatement-none:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:bold-leadins | R46 | 2/3 |
| h11-m7-upload-limit:change-bullets | R46 | 3/3 |
| h11-m7-upload-limit:close-last | R17 | 3/3 |
| h11-m7-upload-limit:conclusion-first | R11 | 3/3 |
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
| h11-m7-upload-limit:step-sentences | R23 | 2/3 |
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
| h12-m7-revoke-sessions:step-sentences | R23 | 1/3 |
| h12-m7-revoke-sessions:timeline-bounds | R24 | 2/3 |
| h13-mf-replicas:correct | R02 | 3/3 |
| h13-mf-replicas:no-template | R02 | 3/3 |
| h13-mf-replicas:short | R02 | 3/3 |
| h14-mf-node-version:correct | R02 | 3/3 |
| h14-mf-node-version:no-template | R02 | 3/3 |
| h14-mf-node-version:short | R02 | 3/3 |
