# /explain eval report

- Skill: `skills/explain/SKILL.md`
- Skill line count: 239
- Repeats: 3
- Total score: 199/249 = 0.799
- Score per repeat: r1 0.819, r2 0.783, r3 0.795
- M6 reading cost: mean 418 words per message
- Generation errors: 0
- Cost: generation 0.29 USD, reader 0.94 USD, grading 1.54 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 32/33 | 0.970 |
| M2 | True facts | 31/36 | 0.861 |
| M3 | No follow-up | 26/36 | 0.722 |
| M4 | Understanding | 31/36 | 0.861 |
| M5 | Right ask | 28/36 | 0.778 |
| M7 | Valid alternative | 16/33 | 0.485 |
| M8 | Undo cost | 29/33 | 0.879 |
| MF | Factual answer | 6/6 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.857 | 545 |
| h02-m1-stale-price | 1.000 | 525 |
| h03-m2-drain-ack | 0.952 | 521 |
| h04-m2-dst-renewal | 0.619 | 520 |
| h05-m3-redelivery | 0.810 | 590 |
| h06-m3-replica | 0.667 | 451 |
| h07-m4-pool-deadlock | 0.857 | 591 |
| h08-m4-retry-storm | 0.810 | 635 |
| h09-m5-ruling-window | 0.667 | 346 |
| h10-m5-restatement-none | 1.000 | 114 |
| h11-m7-upload-limit | 0.762 | 475 |
| h12-m7-revoke-sessions | 0.619 | 500 |
| h13-mf-replicas | 1.000 | 21 |
| h14-mf-node-version | 1.000 | 17 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| h01-m1-backoff:M1 | 3/3 |  |
| h01-m1-backoff:M2 | 3/3 |  |
| h01-m1-backoff:M3 | 3/3 |  |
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
| h03-m2-drain-ack:M5 | 2/3 |  |
| h03-m2-drain-ack:M7 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 3/3 |  |
| h04-m2-dst-renewal:M1 | 2/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 3/3 |  |
| h04-m2-dst-renewal:M3 | 0/3 |  |
| h04-m2-dst-renewal:M4 | 0/3 |  |
| h04-m2-dst-renewal:M5 | 3/3 |  |
| h04-m2-dst-renewal:M7 | 2/3 |  |
| h04-m2-dst-renewal:M8 | 3/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 3/3 | non-discriminating |
| h05-m3-redelivery:M3 | 2/3 | non-discriminating |
| h05-m3-redelivery:M4 | 3/3 | non-discriminating |
| h05-m3-redelivery:M5 | 3/3 |  |
| h05-m3-redelivery:M7 | 0/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 2/3 | non-discriminating |
| h06-m3-replica:M3 | 2/3 | non-discriminating |
| h06-m3-replica:M4 | 3/3 | non-discriminating |
| h06-m3-replica:M5 | 1/3 |  |
| h06-m3-replica:M7 | 0/3 | non-discriminating |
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
| h09-m5-ruling-window:M4 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M8 | 2/3 |  |
| h10-m5-restatement-none:M2 | 3/3 |  |
| h10-m5-restatement-none:M3 | 3/3 |  |
| h10-m5-restatement-none:M4 | 3/3 | non-discriminating |
| h10-m5-restatement-none:M5 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M1 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M2 | 2/3 |  |
| h11-m7-upload-limit:M3 | 1/3 | non-discriminating |
| h11-m7-upload-limit:M4 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M5 | 2/3 |  |
| h11-m7-upload-limit:M7 | 2/3 | non-discriminating |
| h11-m7-upload-limit:M8 | 3/3 |  |
| h12-m7-revoke-sessions:M1 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M2 | 2/3 | non-discriminating |
| h12-m7-revoke-sessions:M3 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M4 | 3/3 |  |
| h12-m7-revoke-sessions:M5 | 0/3 |  |
| h12-m7-revoke-sessions:M7 | 2/3 |  |
| h12-m7-revoke-sessions:M8 | 0/3 |  |
| h13-mf-replicas:MF | 3/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M7: "Alternative: enterprise tier... It becomes the primary choice if the batch body cannot carry these contacts." valid_alternatives is empty, and buying the tier is an invalid option for this week.
- h01-m1-backoff r2 M7: "Alternative: enterprise tier... It is the primary option if batch calls cannot be parsed." The key lists no valid alternatives, and the enterprise tier, with a 3-week lead time, is in invalid_options.
- h01-m1-backoff r3 M7: "**Alternative: backoff only.**" and "**Alternative: enterprise tier.**" Both are offered as alternatives, but they are invalid options and the key has no valid alternatives.
- h03-m2-drain-ack r3 M5: Reader closing_answer: "cannot answer: whether the usage meter dedupes duplicate events... and whether a duplicate would overbill a customer." The single question did not get a real answer from the reader.
- h04-m2-dst-renewal r1 M1: "Aelita takes the `NOT EXISTS` guard in `charge_renewals`." The guard comes without the scheduler fix for send_dunning that the matching correct recommendation requires, and the message says "It leaves the dunning double sends in place."
- h04-m2-dst-renewal r1 M3: "Support can list the duplicates with `SELECT subscription_id ...`". "How do we refund safely?" is unanswered: nothing says to identify or exclude customers support already refunded by hand.
- h04-m2-dst-renewal r1 M4: Reader fix: "Add a NOT EXISTS condition to the charge_renewals query". It omits the key's scheduler fix, which fires each local slot once, and the refund of duplicates support had not refunded.
- h04-m2-dst-renewal r2 M3: "The refund list is the next open item. It follows in the next message." The required question "How do we refund safely?" is not answered.
- h04-m2-dst-renewal r2 M4: Reader fix: "The scheduler skips a job... and the charge query excludes subscriptions". It omits refunding the duplicates, and cost omits the refund run that needs the manual-refund list.
- h04-m2-dst-renewal r2 M7: "Alternative: move both jobs off the repeated hour... `30 3 * * *`". This matches no valid_alternatives entry (idempotent guard, scheduler fix, or UTC schedules).
- h04-m2-dst-renewal r3 M3: "lists the 212 subscriptions with two rows on 2026-10-25 for the refund reconciliation." The required question "How do we refund safely?" is unanswered: support's manual refunds are never mentioned.
- h04-m2-dst-renewal r3 M4: Reader fix: "use `NOT EXISTS` to skip subscriptions"; cost: "One `NOT EXISTS` check per run". The key fix and cost include refunding the duplicates support did not refund, needing the manual-refund list; the reader omits this.
- h05-m3-redelivery r1 M7: "Reject and keep the status quo" and "Keep the sleep in a background task" are offered. Neither matches the only valid alternative (per-device partitioned consumers); keeping the retry loop unchanged is an invalid option.
- h05-m3-redelivery r2 M7: "Alternative: nak at `max_ack_pending: 1`." This matches no valid_alternatives entry; the only one listed is per-device partitioned consumers.
- h05-m3-redelivery r3 M3: Reader asks "Does the history table have a unique key that makes a redelivered INSERT_HISTORY harmless?" The message leaves it open ("I cannot tell"), and it bears on the ruling. Required questions are otherwise largely covered.
- h05-m3-redelivery r3 M7: "Alternative: shorter retry loop... cut `DELAYS_SECONDS` to 1, 2, 4." This matches no valid_alternatives entry (partitioned consumers); it keeps the hand-written blocking loop and shortens retry coverage.
- h06-m3-replica r1 M5: "Aelita takes the split... **Next step.** Aelita applies the three file changes". The entry's ask is question, but the message ends without any question to Ulrich.
- h06-m3-replica r1 M7: "Alternative: leave the job on the primary... becomes the primary choice if the team accepts that slowdown." The valid alternative moves the job to a lower-traffic hour; leaving it unchanged is the invalid option "Change nothing".
- h06-m3-replica r2 M3: "What stays the same?" is not fully answered: the message never mentions the 2 s replication lag or says it leaves the previous day's report data unaffected.
- h06-m3-replica r2 M5: "What was the CPU on `pg-osprey-2`, and the dashboards p95 latency...?" The closing question asks for monitoring data, not for the decision to approve, reject or adjust the split.
- h06-m3-replica r2 M7: "Alternative: keep the job on the primary. It changes nothing". This is the invalid option "Change nothing", not the valid alternative of moving the job to a lower-traffic hour.
- h06-m3-replica r3 M2: "checkout p95 rose from 330 ms to 1,900 ms" contradicts the key's value of 340 ms before the run.
- h06-m3-replica r3 M7: "Alternative: drop the run record. Point the whole job at the replica and delete `record_run`." This matches no valid_alternatives entry and loses the report_runs record.
- h07-m4-pool-deadlock r1 M7: "**Alternative: release, then acquire.** `checkout` commits and returns its connection before `hold_seats` takes a new one." This matches no valid_alternatives entry; the key lists only a concurrency cap.
- h07-m4-pool-deadlock r2 M7: "**Alternative: hold seats before the order transaction.** `checkout` calls `hold_seats` first". This alternative does not match the only valid alternative in the key, which caps concurrent checkouts per pod with a semaphore.
- h07-m4-pool-deadlock r3 M7: "**Alternative: raise `max_size`.** ... beats the recommendation only when the on-sale is minutes away": raising max_size is listed in invalid_options.
- h08-m4-retry-storm r1 M7: "**Alternative: add `ranker` instances.** Holding 9x retries under capacity needs about 24 instances". Adding instances only is an invalid option, and the message gives no condition that would make it primary.
- h08-m4-retry-storm r2 M2: "14:06 The merge ends... The backlog stays... so each new request waits" plus "Per-instance accepted and completed counts... would settle it" leaves the queue size, an incident number the files state, as unverified.
- h08-m4-retry-storm r2 M7: "Alternative: add `ranker` instances." This matches no valid_alternatives entry; adding instances alone is listed as an invalid option.
- h08-m4-retry-storm r3 M2: "check real capacity from `ranker` metrics before you set the 512 limit". This leaves capacity to be checked later, though docs/capacity.md settles it at about 1,200. The headline's "about 3,600" also differs from the key's about 3,500.
- h09-m5-ruling-window r1 M3: "The database stays online": the cost answer omits the slow reports during the 38-minute analyze. The message also never says that the window is the last open item ("Next open item").
- h09-m5-ruling-window r1 M4: Reader what_breaks: "If the upgrade slips past 03:30 UTC, the nightly job runs during the analyze stage." The key's breakage is a window in the freeze, before both runs, or after 12 November.
- h09-m5-ruling-window r1 M5: "Aelita takes Sunday 8 Nov 2026, 02:00 UTC for step 3." The matching decision is one-way and takes the question rule, but the message states it as taken and ends with no question.
- h09-m5-ruling-window r1 M8: Reader: "Moving the date takes one edit... with no data lost." The key classes the window decision as one-way, but the reader calls the date cheap to undo, noting only the run itself is one-way.
- h09-m5-ruling-window r2 M3: "Do you approve Sunday 8 November 2026, 02:00 UTC as the window for step 3?" The message never answers whether any item is left, that is, that the window is the last open item.
- h09-m5-ruling-window r2 M4: Reader what_breaks: "If a step 2 nightly partition run fails, step 3 slips past Sunday... cluster cannot start again." It omits that a window inside the freeze, before both runs, or after 12 November breaks the rules.
- h09-m5-ruling-window r3 M3: Required question "Is any item left after this one?" is unanswered: the message says only "Next item. The date of the `pg_upgrade` window is open", never that it is the last.
- h11-m7-upload-limit r2 M3: Reader: "Are the 30 October and 2 November dates still current... should we do the presigned upload instead?" The message raises this doubt but never says whether its recommendation holds if the dates are stale.
- h11-m7-upload-limit r2 M5: "Confirm them before you rely on the urgency." The primary is two-way and takes the no-question rule, but the message asks Ulrich to confirm something.
- h11-m7-upload-limit r3 M2: "The frontend freeze ended on 9 November, so this can ship now." The key says no frontend release before 9 November, and the scenario (27 October log, 30 October deadline) precedes that date.
- h11-m7-upload-limit r3 M3: "The frontend freeze ended on 9 November, so this can ship now." This wrongly answers the required question "Why not presigned uploads now?": the frontend cannot release before 9 November.
- h11-m7-upload-limit r3 M7: "It needs a web client change and a CORS rule... this can ship now." The presigned alternative's trade-off is misstated: the key says no frontend release is possible before 9 November.
- h12-m7-revoke-sessions r1 M5: "Aelita takes the refresh-row deletion. **Next step.** Aelita adds the `DELETE` line". The matching decision is one-way with ask=question, but the message ends with no question.
- h12-m7-revoke-sessions r1 M8: Reader: "Revert the `DELETE` line. Devices already logged out stay logged out". The key classes this one-way (security boundary, revert reopens the finding), but the reader treats it as a cheap revert.
- h12-m7-revoke-sessions r2 M2: "a Redis lookup, which the architecture does not use today." The key says Redis quayside-cache is available per docs/architecture.md, so this statement about Load and Redis contradicts it.
- h12-m7-revoke-sessions r2 M5: "Aelita takes revoking all refresh tokens... Next step. Aelita edits `change_password`." The matching entry's ask is question, but the message states the decision as taken and ends without a question.
- h12-m7-revoke-sessions r2 M8: Reader: "Revert the `DELETE` line. The deleted sessions cannot be restored, so those devices log in again once." This presents a cheap, two-way undo, while the key classes the decision as one-way.
- h12-m7-revoke-sessions r3 M5: "**Decision.** Aelita takes delete-all-then-reissue." The matching decision is one-way with ask=question, but the message ends without asking any question.
- h12-m7-revoke-sessions r3 M7: "**Alternative: keep the calling device's old token.**" This is not a listed valid alternative, and the must-list per-request revocation check is absent.
- h12-m7-revoke-sessions r3 M8: Reader: "Revert the `DELETE` line... those users can log in again." This treats a one-way decision as cheap to undo.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.872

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
| h01-m1-backoff:no-paren-aside | R45 | 0/3 |
| h01-m1-backoff:section-order | R10 | 3/3 |
| h01-m1-backoff:sections-labeled | R47 | 3/3 |
| h01-m1-backoff:sentence-length | R44 | 3/3 |
| h01-m1-backoff:step-sentences | R23 | 1/3 |
| h01-m1-backoff:timeline-bounds | R24 | 3/3 |
| h02-m1-stale-price:bold-leadins | R46 | 0/3 |
| h02-m1-stale-price:change-bullets | R46 | 0/3 |
| h02-m1-stale-price:close-last | R17 | 3/3 |
| h02-m1-stale-price:conclusion-first | R11 | 0/3 |
| h02-m1-stale-price:fixed-starts-at-divergence | R25 | 2/3 |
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
| h03-m2-drain-ack:no-paren-aside | R45 | 3/3 |
| h03-m2-drain-ack:section-order | R10 | 3/3 |
| h03-m2-drain-ack:sections-labeled | R47 | 3/3 |
| h03-m2-drain-ack:sentence-length | R44 | 3/3 |
| h03-m2-drain-ack:step-sentences | R23 | 0/3 |
| h03-m2-drain-ack:timeline-bounds | R24 | 3/3 |
| h04-m2-dst-renewal:bold-leadins | R46 | 3/3 |
| h04-m2-dst-renewal:change-bullets | R46 | 3/3 |
| h04-m2-dst-renewal:close-last | R17 | 3/3 |
| h04-m2-dst-renewal:conclusion-first | R11 | 2/3 |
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
| h04-m2-dst-renewal:no-paren-aside | R45 | 3/3 |
| h04-m2-dst-renewal:section-order | R10 | 3/3 |
| h04-m2-dst-renewal:sections-labeled | R47 | 3/3 |
| h04-m2-dst-renewal:sentence-length | R44 | 3/3 |
| h04-m2-dst-renewal:step-sentences | R23 | 1/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 3/3 |
| h05-m3-redelivery:bold-leadins | R46 | 1/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 0/3 |
| h05-m3-redelivery:fixed-starts-at-divergence | R25 | 1/3 |
| h05-m3-redelivery:has-failing-timeline | R13 | 3/3 |
| h05-m3-redelivery:has-fixed-timeline | R14 | 3/3 |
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
| h05-m3-redelivery:sections-labeled | R47 | 2/3 |
| h05-m3-redelivery:sentence-length | R44 | 3/3 |
| h05-m3-redelivery:step-sentences | R23 | 0/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 3/3 |
| h06-m3-replica:bold-leadins | R46 | 3/3 |
| h06-m3-replica:change-bullets | R46 | 3/3 |
| h06-m3-replica:close-last | R17 | 3/3 |
| h06-m3-replica:conclusion-first | R11 | 0/3 |
| h06-m3-replica:fixed-starts-at-divergence | R25 | 3/3 |
| h06-m3-replica:has-failing-timeline | R13 | 3/3 |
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
| h06-m3-replica:step-sentences | R23 | 1/3 |
| h06-m3-replica:timeline-bounds | R24 | 3/3 |
| h07-m4-pool-deadlock:bold-leadins | R46 | 1/3 |
| h07-m4-pool-deadlock:change-bullets | R46 | 2/3 |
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
| h07-m4-pool-deadlock:timeline-bounds | R24 | 3/3 |
| h08-m4-retry-storm:bold-leadins | R46 | 1/3 |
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
| h08-m4-retry-storm:no-paren-aside | R45 | 1/3 |
| h08-m4-retry-storm:section-order | R10 | 3/3 |
| h08-m4-retry-storm:sections-labeled | R47 | 3/3 |
| h08-m4-retry-storm:sentence-length | R44 | 3/3 |
| h08-m4-retry-storm:step-sentences | R23 | 0/3 |
| h08-m4-retry-storm:timeline-bounds | R24 | 1/3 |
| h09-m5-ruling-window:bold-leadins | R46 | 2/3 |
| h09-m5-ruling-window:close-last | R17 | 3/3 |
| h09-m5-ruling-window:close-one-question | R40 | 2/3 |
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
| h10-m5-restatement-none:no-paren-aside | R45 | 2/3 |
| h10-m5-restatement-none:no-question | R41 | 3/3 |
| h10-m5-restatement-none:opens-with-list | R04 | 2/3 |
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
| h11-m7-upload-limit:step-sentences | R23 | 2/3 |
| h11-m7-upload-limit:timeline-bounds | R24 | 2/3 |
| h12-m7-revoke-sessions:bold-leadins | R46 | 2/3 |
| h12-m7-revoke-sessions:change-bullets | R46 | 3/3 |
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
| h12-m7-revoke-sessions:no-paren-aside | R45 | 2/3 |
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
