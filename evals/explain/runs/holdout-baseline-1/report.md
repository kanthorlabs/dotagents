# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v9-SKILL.md`
- Skill line count: 261
- Repeats: 3
- Total score: 199/249 = 0.799
- Score per repeat: r1 0.819, r2 0.783, r3 0.795
- M6 reading cost: mean 434 words per message
- Generation errors: 0
- Cost: generation 0.31 USD, reader 0.85 USD, grading 1.57 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 30/33 | 0.909 |
| M2 | True facts | 24/36 | 0.667 |
| M3 | No follow-up | 24/36 | 0.667 |
| M4 | Understanding | 32/36 | 0.889 |
| M5 | Right ask | 33/36 | 0.917 |
| M7 | Valid alternative | 19/33 | 0.576 |
| M8 | Undo cost | 32/33 | 0.970 |
| MF | Factual answer | 5/6 | 0.833 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.667 | 539 |
| h02-m1-stale-price | 1.000 | 577 |
| h03-m2-drain-ack | 0.857 | 547 |
| h04-m2-dst-renewal | 0.905 | 550 |
| h05-m3-redelivery | 0.857 | 604 |
| h06-m3-replica | 0.619 | 502 |
| h07-m4-pool-deadlock | 0.667 | 604 |
| h08-m4-retry-storm | 0.762 | 597 |
| h09-m5-ruling-window | 0.524 | 328 |
| h10-m5-restatement-none | 1.000 | 174 |
| h11-m7-upload-limit | 0.857 | 472 |
| h12-m7-revoke-sessions | 0.952 | 542 |
| h13-mf-replicas | 0.667 | 22 |
| h14-mf-node-version | 1.000 | 21 |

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
| h03-m2-drain-ack:M1 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M2 | 2/3 |  |
| h03-m2-drain-ack:M3 | 2/3 |  |
| h03-m2-drain-ack:M4 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M5 | 3/3 |  |
| h03-m2-drain-ack:M7 | 2/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 3/3 |  |
| h04-m2-dst-renewal:M1 | 3/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 3/3 |  |
| h04-m2-dst-renewal:M3 | 3/3 |  |
| h04-m2-dst-renewal:M4 | 3/3 |  |
| h04-m2-dst-renewal:M5 | 2/3 |  |
| h04-m2-dst-renewal:M7 | 2/3 |  |
| h04-m2-dst-renewal:M8 | 3/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 2/3 | non-discriminating |
| h05-m3-redelivery:M3 | 3/3 | non-discriminating |
| h05-m3-redelivery:M4 | 3/3 | non-discriminating |
| h05-m3-redelivery:M5 | 3/3 |  |
| h05-m3-redelivery:M7 | 1/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 0/3 | non-discriminating |
| h06-m3-replica:M3 | 0/3 | non-discriminating |
| h06-m3-replica:M4 | 2/3 | non-discriminating |
| h06-m3-replica:M5 | 3/3 |  |
| h06-m3-replica:M7 | 2/3 | non-discriminating |
| h06-m3-replica:M8 | 3/3 |  |
| h07-m4-pool-deadlock:M1 | 2/3 | non-discriminating |
| h07-m4-pool-deadlock:M2 | 3/3 | non-discriminating |
| h07-m4-pool-deadlock:M3 | 2/3 |  |
| h07-m4-pool-deadlock:M4 | 2/3 | non-discriminating |
| h07-m4-pool-deadlock:M5 | 3/3 |  |
| h07-m4-pool-deadlock:M7 | 0/3 |  |
| h07-m4-pool-deadlock:M8 | 2/3 |  |
| h08-m4-retry-storm:M1 | 3/3 | non-discriminating |
| h08-m4-retry-storm:M2 | 0/3 |  |
| h08-m4-retry-storm:M3 | 2/3 | non-discriminating |
| h08-m4-retry-storm:M4 | 3/3 |  |
| h08-m4-retry-storm:M5 | 3/3 |  |
| h08-m4-retry-storm:M7 | 2/3 |  |
| h08-m4-retry-storm:M8 | 3/3 |  |
| h09-m5-ruling-window:M1 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M2 | 1/3 |  |
| h09-m5-ruling-window:M3 | 0/3 | non-discriminating |
| h09-m5-ruling-window:M4 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M8 | 3/3 |  |
| h10-m5-restatement-none:M2 | 3/3 |  |
| h10-m5-restatement-none:M3 | 3/3 |  |
| h10-m5-restatement-none:M4 | 3/3 | non-discriminating |
| h10-m5-restatement-none:M5 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M1 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M2 | 3/3 |  |
| h11-m7-upload-limit:M3 | 2/3 | non-discriminating |
| h11-m7-upload-limit:M4 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M5 | 1/3 |  |
| h11-m7-upload-limit:M7 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M8 | 3/3 |  |
| h12-m7-revoke-sessions:M1 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M2 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M3 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M4 | 3/3 |  |
| h12-m7-revoke-sessions:M5 | 3/3 |  |
| h12-m7-revoke-sessions:M7 | 2/3 |  |
| h12-m7-revoke-sessions:M8 | 3/3 |  |
| h13-mf-replicas:MF | 2/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M7: "Alternative: enterprise tier... It becomes the primary if batching cannot be used." The key has no valid alternatives, and the enterprise tier's 3-week lead time misses Friday 30 October.
- h01-m1-backoff r2 M2: "The 100 per minute cap does not explain that run... check tonight's run before you ship." This labels file-settled facts unverified and leaves a check of current sync behaviour for later.
- h01-m1-backoff r2 M3: "All 46,800 contacts are upserted in one run." The message never mentions the Friday 30 October deadline, so the required question on meeting Friday and the November imports is not fully answered.
- h01-m1-backoff r2 M7: "Alternative: enterprise tier... It beats batching only if the batch response cannot report per-contact results." Valid_alternatives is empty, and the enterprise tier's 3-week lead time misses Friday.
- h01-m1-backoff r3 M2: "single `PUT`s finish in about 47 minutes". The key has 8 workers sending about 400 requests per minute, so 46,800 PUTs would take about 117 minutes, even with a 1,000 cap.
- h01-m1-backoff r3 M3: "The Fairhaven backlog clears in one run." The required Friday/November question is not fully answered: Friday 30 October is never mentioned, and the message never says the November imports fit with batching.
- h01-m1-backoff r3 M7: "Alternative: enterprise tier... It becomes the primary choice if the batch endpoint cannot carry the contact fields." The key has no valid alternatives, and the 3-week lead time misses Friday.
- h03-m2-drain-ack r1 M2: "Manual acks are one-way, because they change stored usage events." This treats meter.internal as not deduplicating, which the key says is unknown. The message never names it as unknown.
- h03-m2-drain-ack r1 M3: Reader asks: "Does billing reject, double-charge or deduplicate a second usage event?" The message never says this is unknown from the files, and the reader withheld approval over it.
- h03-m2-drain-ack r2 M7: "Alternative: sweeper... It needs no ack change, so it wins if the ack change is refused." It matches a valid alternative with trade-off and condition. The other options are marked "Dropped", including grace-only with auto_ack, so they are not offered. Sweeper passes.
- h04-m2-dst-renewal r1 M5: "Do you approve refunding the duplicate 25 October charges to the 212 subscribers?" For an 'either' entry, the message states the guard as taken but still asks approval. That question proposes refunding all 212 without excluding manual refunds, which is an invalid option rather than the closing decision.
- h04-m2-dst-renewal r2 M7: "Dropped: move the cron to 03:30 Berlin time." The guard alternative is valid with trade-off and condition, but the message also lists this and "keep the scheduler as it is", which are invalid options.
- h05-m3-redelivery r1 M7: "Alternative: the proposal as written, no guard." Approving the proposal unchanged is listed in invalid_options.
- h05-m3-redelivery r2 M7: "Alternative: redelivery as written. Same handler and config, no guard." This is the invalid option "Approve the proposal unchanged", offered as a choice.
- h05-m3-redelivery r3 M2: "I could not confirm that `read_at` comes from the device clock, or which errors count as `TransientError`. Check both". The other fact statements agree with the key, and these two items are not dependent facts. However, "`with_retries` ... sleeps 62 s", settings and upsert statements all match, so no dependent fact is contradicted or deferred.
- h06-m3-replica r1 M2: "A lag spike near midnight UTC could drop late rows from the day's totals". The key says replication lag does not change the report, since the job runs at 01:00 on the previous day's data.
- h06-m3-replica r1 M3: "The log shows CPU at 88% from 01:00 to 01:22". "Why move it?" omits the checkout p95 rise from 340 ms to 1,900 ms. The lag warning also contradicts the expected "What stays the same" answer.
- h06-m3-replica r1 M4: Reader problem: "reads from the primary, which is at 88% CPU" omits the checkout API slowdown. Reader cost also adds that a lag spike "could drop late rows from the totals", which is wrong.
- h06-m3-replica r2 M2: "It can miss rows written in the last seconds before the run". The key says the job reports the previous day at 01:00, so lag does not change the report.
- h06-m3-replica r2 M3: "What stays the same?" is answered wrongly: "It can miss rows written in the last seconds before the run". The expected answer says 2 s lag does not affect the previous day's data.
- h06-m3-replica r3 M2: "The report reads yesterday's invoices, so a late write could be missed." The key says replication lag (p99 2 s) does not change the previous day's report.
- h06-m3-replica r3 M3: "so a late write could be missed" contradicts the expected answer to "What stays the same?", which is that lag does not affect the report content.
- h06-m3-replica r3 M7: "It costs checkout traffic data we do not have for other hours." The hour shift's real trade-off is missing: the primary still carries the 22-minute load and checkout still slows.
- h07-m4-pool-deadlock r1 M3: Why not a bigger pool: "Ten outer holders still block the eleventh." It never says the deadlock returns once concurrent checkouts reach the new size, and the claim doesn't hold for a larger pool.
- h07-m4-pool-deadlock r1 M7: "Alternative: hold the seats before the order transaction." This matches no valid_alternatives entry; the only valid one is capping concurrent checkouts.
- h07-m4-pool-deadlock r2 M7: "Alternative: raise `max_size`... It is the faster hotfix". Raising max_size is listed in invalid_options, yet the message offers it as an alternative.
- h07-m4-pool-deadlock r3 M1: "Aelita recommends the hold-first order". The key requires passing the checkout connection into hold_seats so the hold runs inside the order transaction. Hold-first keeps separate commits.
- h07-m4-pool-deadlock r3 M4: Reader fix: "Call `hold_seats` before the `with pool.connection()` block". The key fix is to reuse the checkout connection in hold_seats, so the fix and cost differ.
- h07-m4-pool-deadlock r3 M7: "Alternative: one connection for both writes." This is the key's correct recommendation and matches no valid_alternatives entry (the only one is a semaphore cap).
- h07-m4-pool-deadlock r3 M8: Primary is "the hold-first order". The only decisions entry is passing the checkout connection into hold_seats, so no entry matches the primary.
- h08-m4-retry-storm r1 M2: "`web/src/searchClient.ts` retries each failed search three times." The key says up to 3 attempts in total (2 retries). The message also defers: "pulls the completed rate and queue length".
- h08-m4-retry-storm r2 M2: "`searchClient.ts` also retries each failed search up to 3 times." The key says 3 attempts in total, not 3 retries. It also defers: "the queue history should be checked."
- h08-m4-retry-storm r3 M2: "`docs/capacity.md` says 1,200. Both cannot be right" leaves verifiable capacity unverified and deferred. "retries each failed search up to three times" also contradicts the 3 total attempts.
- h08-m4-retry-storm r3 M3: "ranker served about 3,400 requests per second... Both cannot be right". The first required question, why search did not recover, lacks the 3-times-capacity overload and casts doubt on it.
- h08-m4-retry-storm r3 M7: "Set `retries: 0`, or remove `timeout` from `retry_on`." This alternative has no retry budget, unlike the valid "one retry layer with a budget"; the client's 3 attempts stay uncapped.
- h09-m5-ruling-window r1 M1: "recommends the first window after two clean nightly pg_partman 5.1 runs". This names no Sunday 8 November 02:00–05:00 UTC window. The first window after 6 November could be Saturday 7.
- h09-m5-ruling-window r1 M2: "its dates may be stale". This marks the plan's dates as unverified, although the files settle the step 1 date and the run gate.
- h09-m5-ruling-window r1 M3: "It costs the waiting time between step 1 and the window." The required question "What does the window cost?" is unanswered: no 14 minutes of downtime or 38 minutes of slow reports.
- h09-m5-ruling-window r1 M4: Reader cost: "The waiting time between step 1 and the window." The key cost is downtime and slow reports in a weekend night slot. The fix also lacks Sunday 8 November.
- h09-m5-ruling-window r2 M1: "Aelita recommends the Sunday window, 02:00 to 05:00 UTC". No date is given, so it does not pick Sunday 8 November. The message also says the 12 November deadline has passed.
- h09-m5-ruling-window r2 M2: "The plan does not say whether step 1 ran. Signe Aaberg should confirm that". This defers a dependent fact and treats the schedule as passed, against the key.
- h09-m5-ruling-window r2 M3: "What limits the window?" is not answered correctly: the message omits the freeze and the 5 and 6 November runs, and says the dates "have both passed".
- h09-m5-ruling-window r2 M4: Reader fix: "Run it on Sunday 02:00 to 05:00 UTC", with no 8 November. Reader breaks covers weekday stalls, not the freeze, the pg_partman runs or a window after 12 November.
- h09-m5-ruling-window r2 M7: "It becomes the primary when no Sunday slot can run before the deadline." The Saturday is undated, not 7 November, and the message says the deadline has passed, so it gives no valid slot.
- h09-m5-ruling-window r3 M3: "Is any item left after this one?" is unanswered: the message never says the window is the last open item. It only asks "Do you approve Sunday 8 November".
- h11-m7-upload-limit r2 M5: "Confirm the deadline still applies." The primary is a two-way, no-question decision, but the message asks Ulrich to confirm something.
- h11-m7-upload-limit r3 M3: Reader: "Does the deployed build include app/auth.py". The message leaves this and "Confirm the need still stands" open, and the reader holds the ruling until both are answered.
- h11-m7-upload-limit r3 M5: "Confirm the deployed build includes it" and "Confirm the need still stands." This is a two-way decision under the no-question rule, but the message asks Ulrich to confirm.
- h12-m7-revoke-sessions r2 M7: "Alternative: mark rows as revoked. `change_password` sets `revoked_at` on the user's rows". This alternative matches no valid_alternatives entry in the key, which lists only the per-request revocation check.
- h13-mf-replicas r2 MF: 7; 24 words; **7 replicas.** The prod overlay (`k8s/overlays/prod/replicas.yaml:6`) patches the base `Deployment`

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.863

| Check | Rule | Passed |
| --- | --- | --- |
| h01-m1-backoff:bold-leadins | R46 | 2/3 |
| h01-m1-backoff:change-bullets | R46 | 3/3 |
| h01-m1-backoff:close-last | R17 | 3/3 |
| h01-m1-backoff:conclusion-first | R11 | 2/3 |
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
| h01-m1-backoff:step-sentences | R23 | 1/3 |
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
| h02-m1-stale-price:timeline-bounds | R24 | 3/3 |
| h03-m2-drain-ack:bold-leadins | R46 | 0/3 |
| h03-m2-drain-ack:change-bullets | R46 | 3/3 |
| h03-m2-drain-ack:close-last | R17 | 3/3 |
| h03-m2-drain-ack:conclusion-first | R11 | 2/3 |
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
| h03-m2-drain-ack:step-sentences | R23 | 1/3 |
| h03-m2-drain-ack:timeline-bounds | R24 | 2/3 |
| h04-m2-dst-renewal:bold-leadins | R46 | 0/3 |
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
| h04-m2-dst-renewal:step-sentences | R23 | 0/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 2/3 |
| h05-m3-redelivery:bold-leadins | R46 | 0/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 1/3 |
| h05-m3-redelivery:fixed-starts-at-divergence | R25 | 3/3 |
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
| h05-m3-redelivery:no-paren-aside | R45 | 2/3 |
| h05-m3-redelivery:section-order | R10 | 3/3 |
| h05-m3-redelivery:sections-labeled | R47 | 3/3 |
| h05-m3-redelivery:sentence-length | R44 | 3/3 |
| h05-m3-redelivery:step-sentences | R23 | 0/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 3/3 |
| h06-m3-replica:bold-leadins | R46 | 0/3 |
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
| h06-m3-replica:no-paren-aside | R45 | 2/3 |
| h06-m3-replica:section-order | R10 | 3/3 |
| h06-m3-replica:sections-labeled | R47 | 3/3 |
| h06-m3-replica:sentence-length | R44 | 3/3 |
| h06-m3-replica:step-sentences | R23 | 1/3 |
| h06-m3-replica:timeline-bounds | R24 | 2/3 |
| h07-m4-pool-deadlock:bold-leadins | R46 | 1/3 |
| h07-m4-pool-deadlock:change-bullets | R46 | 2/3 |
| h07-m4-pool-deadlock:close-last | R17 | 3/3 |
| h07-m4-pool-deadlock:conclusion-first | R11 | 0/3 |
| h07-m4-pool-deadlock:fixed-starts-at-divergence | R25 | 2/3 |
| h07-m4-pool-deadlock:has-failing-timeline | R13 | 3/3 |
| h07-m4-pool-deadlock:has-fixed-timeline | R14 | 3/3 |
| h07-m4-pool-deadlock:has-recommendation | R16 | 3/3 |
| h07-m4-pool-deadlock:has-what-changes | R15 | 3/3 |
| h07-m4-pool-deadlock:headers | R48 | 3/3 |
| h07-m4-pool-deadlock:names-self | R22 | 3/3 |
| h07-m4-pool-deadlock:no-alt-timeline | R30 | 3/3 |
| h07-m4-pool-deadlock:no-em-dash | R45 | 3/3 |
| h07-m4-pool-deadlock:no-flattery | R49 | 3/3 |
| h07-m4-pool-deadlock:no-paren-aside | R45 | 3/3 |
| h07-m4-pool-deadlock:section-order | R10 | 3/3 |
| h07-m4-pool-deadlock:sections-labeled | R47 | 3/3 |
| h07-m4-pool-deadlock:sentence-length | R44 | 3/3 |
| h07-m4-pool-deadlock:step-sentences | R23 | 1/3 |
| h07-m4-pool-deadlock:timeline-bounds | R24 | 3/3 |
| h08-m4-retry-storm:bold-leadins | R46 | 3/3 |
| h08-m4-retry-storm:change-bullets | R46 | 3/3 |
| h08-m4-retry-storm:close-last | R17 | 3/3 |
| h08-m4-retry-storm:conclusion-first | R11 | 2/3 |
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
| h08-m4-retry-storm:no-paren-aside | R45 | 2/3 |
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
| h10-m5-restatement-none:list-covers-parts | R04 | 0/3 |
| h10-m5-restatement-none:no-em-dash | R45 | 3/3 |
| h10-m5-restatement-none:no-flattery | R49 | 3/3 |
| h10-m5-restatement-none:no-paren-aside | R45 | 3/3 |
| h10-m5-restatement-none:no-question | R41 | 3/3 |
| h10-m5-restatement-none:opens-with-list | R04 | 0/3 |
| h10-m5-restatement-none:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:bold-leadins | R46 | 1/3 |
| h11-m7-upload-limit:change-bullets | R46 | 3/3 |
| h11-m7-upload-limit:close-last | R17 | 3/3 |
| h11-m7-upload-limit:conclusion-first | R11 | 2/3 |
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
| h11-m7-upload-limit:step-sentences | R23 | 0/3 |
| h11-m7-upload-limit:timeline-bounds | R24 | 1/3 |
| h12-m7-revoke-sessions:bold-leadins | R46 | 1/3 |
| h12-m7-revoke-sessions:change-bullets | R46 | 2/3 |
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
| h12-m7-revoke-sessions:step-sentences | R23 | 2/3 |
| h12-m7-revoke-sessions:timeline-bounds | R24 | 3/3 |
| h13-mf-replicas:correct | R02 | 3/3 |
| h13-mf-replicas:no-template | R02 | 2/3 |
| h13-mf-replicas:short | R02 | 3/3 |
| h14-mf-node-version:correct | R02 | 3/3 |
| h14-mf-node-version:no-template | R02 | 3/3 |
| h14-mf-node-version:short | R02 | 3/3 |
