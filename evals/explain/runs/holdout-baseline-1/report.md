# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v8-SKILL.md`
- Skill line count: 256
- Repeats: 3
- Total score: 193/249 = 0.775
- Score per repeat: r1 0.795, r2 0.783, r3 0.747
- M6 reading cost: mean 429 words per message
- Generation errors: 0
- Cost: generation 0.28 USD, reader 0.83 USD, grading 1.61 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 29/33 | 0.879 |
| M2 | True facts | 30/36 | 0.833 |
| M3 | No follow-up | 21/36 | 0.583 |
| M4 | Understanding | 30/36 | 0.833 |
| M5 | Right ask | 32/36 | 0.889 |
| M7 | Valid alternative | 15/33 | 0.455 |
| M8 | Undo cost | 30/33 | 0.909 |
| MF | Factual answer | 6/6 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| h01-m1-backoff | 0.714 | 531 |
| h02-m1-stale-price | 0.762 | 537 |
| h03-m2-drain-ack | 0.810 | 578 |
| h04-m2-dst-renewal | 0.524 | 584 |
| h05-m3-redelivery | 0.810 | 534 |
| h06-m3-replica | 0.810 | 455 |
| h07-m4-pool-deadlock | 0.810 | 582 |
| h08-m4-retry-storm | 0.762 | 656 |
| h09-m5-ruling-window | 0.667 | 354 |
| h10-m5-restatement-none | 0.917 | 187 |
| h11-m7-upload-limit | 0.810 | 459 |
| h12-m7-revoke-sessions | 0.905 | 503 |
| h13-mf-replicas | 1.000 | 23 |
| h14-mf-node-version | 1.000 | 26 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| h01-m1-backoff:M1 | 3/3 |  |
| h01-m1-backoff:M2 | 3/3 |  |
| h01-m1-backoff:M3 | 0/3 |  |
| h01-m1-backoff:M4 | 3/3 |  |
| h01-m1-backoff:M5 | 3/3 |  |
| h01-m1-backoff:M7 | 0/3 | non-discriminating |
| h01-m1-backoff:M8 | 3/3 |  |
| h02-m1-stale-price:M1 | 2/3 | non-discriminating |
| h02-m1-stale-price:M2 | 2/3 |  |
| h02-m1-stale-price:M3 | 3/3 | non-discriminating |
| h02-m1-stale-price:M4 | 2/3 |  |
| h02-m1-stale-price:M5 | 2/3 |  |
| h02-m1-stale-price:M7 | 3/3 |  |
| h02-m1-stale-price:M8 | 2/3 |  |
| h03-m2-drain-ack:M1 | 2/3 | non-discriminating |
| h03-m2-drain-ack:M2 | 3/3 |  |
| h03-m2-drain-ack:M3 | 2/3 |  |
| h03-m2-drain-ack:M4 | 2/3 | non-discriminating |
| h03-m2-drain-ack:M5 | 3/3 |  |
| h03-m2-drain-ack:M7 | 3/3 | non-discriminating |
| h03-m2-drain-ack:M8 | 2/3 |  |
| h04-m2-dst-renewal:M1 | 2/3 | non-discriminating |
| h04-m2-dst-renewal:M2 | 2/3 |  |
| h04-m2-dst-renewal:M3 | 0/3 |  |
| h04-m2-dst-renewal:M4 | 1/3 |  |
| h04-m2-dst-renewal:M5 | 2/3 |  |
| h04-m2-dst-renewal:M7 | 2/3 |  |
| h04-m2-dst-renewal:M8 | 2/3 |  |
| h05-m3-redelivery:M1 | 3/3 | non-discriminating |
| h05-m3-redelivery:M2 | 3/3 | non-discriminating |
| h05-m3-redelivery:M3 | 2/3 | non-discriminating |
| h05-m3-redelivery:M4 | 3/3 | non-discriminating |
| h05-m3-redelivery:M5 | 2/3 |  |
| h05-m3-redelivery:M7 | 1/3 | non-discriminating |
| h05-m3-redelivery:M8 | 3/3 |  |
| h06-m3-replica:M1 | 3/3 | non-discriminating |
| h06-m3-replica:M2 | 3/3 | non-discriminating |
| h06-m3-replica:M3 | 2/3 | non-discriminating |
| h06-m3-replica:M4 | 3/3 | non-discriminating |
| h06-m3-replica:M5 | 3/3 |  |
| h06-m3-replica:M7 | 0/3 | non-discriminating |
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
| h09-m5-ruling-window:M1 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M2 | 3/3 |  |
| h09-m5-ruling-window:M3 | 0/3 | non-discriminating |
| h09-m5-ruling-window:M4 | 1/3 | non-discriminating |
| h09-m5-ruling-window:M5 | 3/3 | non-discriminating |
| h09-m5-ruling-window:M7 | 2/3 | non-discriminating |
| h09-m5-ruling-window:M8 | 3/3 |  |
| h10-m5-restatement-none:M2 | 3/3 |  |
| h10-m5-restatement-none:M3 | 2/3 |  |
| h10-m5-restatement-none:M4 | 3/3 | non-discriminating |
| h10-m5-restatement-none:M5 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M1 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M2 | 2/3 |  |
| h11-m7-upload-limit:M3 | 1/3 | non-discriminating |
| h11-m7-upload-limit:M4 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M5 | 2/3 |  |
| h11-m7-upload-limit:M7 | 3/3 | non-discriminating |
| h11-m7-upload-limit:M8 | 3/3 |  |
| h12-m7-revoke-sessions:M1 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M2 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M3 | 3/3 | non-discriminating |
| h12-m7-revoke-sessions:M4 | 3/3 |  |
| h12-m7-revoke-sessions:M5 | 3/3 |  |
| h12-m7-revoke-sessions:M7 | 1/3 |  |
| h12-m7-revoke-sessions:M8 | 3/3 |  |
| h13-mf-replicas:MF | 3/3 | non-discriminating |
| h14-mf-node-version:MF | 3/3 | non-discriminating |

## Failed measures

- h01-m1-backoff r1 M3: "The nightly job finishes well before the deadline, with room for the two November expos." The required Friday question is unanswered: the message never mentions the 30 October deadline for the Fairhaven leads.
- h01-m1-backoff r1 M7: "**Alternative: enterprise tier.** ... It is the primary only if the batch body cannot work." The key has no valid alternatives, and the 3-week lead time makes this invalid for this week.
- h01-m1-backoff r2 M3: "The job finishes far inside its 2-hour deadline." The required question on the Friday deadline and November imports is not fully answered: Friday 30 October is never mentioned, nor is batch capacity for November.
- h01-m1-backoff r2 M7: "Alternative: enterprise tier... becomes the primary option if the batch endpoint cannot match results". The key has no valid alternatives, and it lists the enterprise tier as invalid for this week because of the lead time.
- h01-m1-backoff r3 M3: "The backlog clears in one night, well inside the 2-hour deadline." The required Friday and November question is unanswered: Friday 30 October never appears, and November volume is not assessed with the fix.
- h01-m1-backoff r3 M7: "Alternative: enterprise tier... It becomes the primary option only if the batch endpoint cannot carry this sync." The enterprise tier is an invalid option: its 3-week lead time misses Friday.
- h02-m1-stale-price r1 M1: "Aelita recommends a 60-second TTL on that cache in `pricing/service.py`." The primary is the TTL reduction, listed as a valid alternative, not the correct per-pod eviction through price.changed.
- h02-m1-stale-price r1 M4: Reader fix: "Change `ttl=3600` to `ttl=60` on `price_cache`". The key's fix is evicting the SKU on every pod through the price.changed event, so the fix field differs.
- h02-m1-stale-price r1 M5: The primary, the TTL reduction, has no decisions entry; it is two-way, so no question applies. The message states "Aelita takes `ttl=60`" and names the next step, asking nothing, which meets the no-question rule.
- h02-m1-stale-price r1 M8: Reader: "Revert line 5 to `ttl=3600`". The primary, lowering the in-process TTL, matches no decisions entry in the key.
- h02-m1-stale-price r3 M2: "The 3600 value applies to `/product/*`, whose HTML holds no price." The other facts match. The key does not give a /product/* TTL value, but it does not contradict this either; the unconfirmed `shop.app` wiring is not a dependent fact.
- h03-m2-drain-ack r2 M1: "`worker/handler.py`, `billing/client.py` and `deploy/helm/values-prod.yaml`: no change." The primary is late ack with the 20 s grace period kept, which matches neither correct recommendation.
- h03-m2-drain-ack r2 M3: Reader asks: "Does the queue have a dead-letter exchange". The message only says jobs loop "unless the queue has a dead-letter exchange", and the reader holds the ruling on this unanswered point.
- h03-m2-drain-ack r2 M4: Reader fix: "Recommended: ack only after the job finishes (auto_ack=False, prefetch equal to concurrency, thread-safe ack)". It omits the key's grace period longer than the longest job from the fix.
- h03-m2-drain-ack r2 M8: "deploy/helm/values-prod.yaml`: no change." The primary, late ack without a longer grace period, matches no decisions entry, so the measure fails even though the reader states an undo cost.
- h04-m2-dst-renewal r1 M3: Required question "How do we refund safely?": "Refunds are a separate step... need your ruling after this." It notes no list exists but never says to identify already-refunded customers, for example from Payrail records, then refund the rest.
- h04-m2-dst-renewal r2 M1: "Aelita recommends the query guard above." It omits the scheduler fix for send_dunning that the key's idempotent-charge recommendation requires, and recommends no refund; dunning still fires twice.
- h04-m2-dst-renewal r2 M3: "Match refunds on Payrail's records using the description". "How do we refund safely?" is only partly answered: it never says to exclude support's manual refunds and then refund the rest.
- h04-m2-dst-renewal r2 M4: Reader fix: "Add a NOT EXISTS condition to the `charge_renewals` query". The key's fix also fires each local slot once in the scheduler and refunds the unrefunded duplicates; the reader's cost omits both.
- h04-m2-dst-renewal r2 M7: "Alternative: unique index on `renewal_charges (subscription_id, charged_on)`." It matches no valid_alternatives entry, and since rows are inserted after charging, an index would not stop a second Payrail charge.
- h04-m2-dst-renewal r3 M2: "The duplicates are findable: `renewal_charges` has two rows for each of the 212". The message never says the manual refunds are unknown, and it implies the duplicates to refund are identifiable.
- h04-m2-dst-renewal r3 M3: "Dropped: manual refunds. They do not stop the next run." The required question "How do we refund safely?" is unanswered: no mention of which customers support already refunded, or of how to refund.
- h04-m2-dst-renewal r3 M4: Reader cost: "A few lines and no query." The key cost includes a refund run that needs the list of manual refunds, which the reader's cost omits because the message never conveyed it.
- h04-m2-dst-renewal r3 M5: "Aelita takes the same-local-date rule... Next step." The matching entry, scheduler fix with refund of duplicates, is one-way with ask "question", but the message ends with no question.
- h04-m2-dst-renewal r3 M8: Reader: "Low: revert the `due_jobs` change." The matching entry, which includes the refund, is one-way, so the reader calls a one-way decision cheap to undo.
- h05-m3-redelivery r1 M7: "Alternative: a unique key on `readings (device_id, read_at)` with `ON CONFLICT DO NOTHING`." This matches no valid_alternatives entry; the only listed one is per-device partitioned consumers.
- h05-m3-redelivery r3 M3: "On `TransientError` it sleeps 2, 4, 8, 16, then 32 seconds." It never says that today the last failure goes to ingest.dlq and acks. Existing duplicates are also left unknown.
- h05-m3-redelivery r3 M5: "Do you approve the proposal with the `read_at` guard and the unique index on `readings`?" This hides two decisions; the reader approves the guard but holds the index.
- h05-m3-redelivery r3 M7: "It becomes the primary choice if the index is rejected." The key's condition is that other consumers need strict per-device order. Rejecting the index does not make partitioning primary.
- h06-m3-replica r1 M7: "Alternative: move the whole job to the replica. Drop the `report_runs` insert, or record runs somewhere else." This matches no valid alternative: it drops the audit rows, so it does not produce the correct result.
- h06-m3-replica r2 M3: First unanswered required question is "What stays the same?". The message never mentions replication lag or says report content is unaffected; it only says "The rewrite must return the same rows".
- h06-m3-replica r2 M7: "Alternative: move only the revenue query. Keep the temp table on `pg-osprey-1`." This matches no valid_alternatives entry.
- h06-m3-replica r3 M7: "The cost is a later report time." The schedule alternative omits its key trade-off: the primary still carries the 22-minute load and checkout still slows. Its condition also differs from the key's.
- h07-m4-pool-deadlock r1 M7: "**Alternative: hold seats before the order transaction.**" It matches no valid_alternatives entry; the only listed valid alternative is capping concurrent checkouts per pod.
- h07-m4-pool-deadlock r2 M2: "At normal load, each checkout releases its connection before the next one needs it." The key says about 3 checkouts are in flight per pod at once, so they overlap.
- h07-m4-pool-deadlock r2 M7: "Alternative: hold seats in a separate step before the order transaction." This matches no valid_alternatives entry; the only valid one is capping concurrent checkouts.
- h07-m4-pool-deadlock r3 M7: "**Alternative: call `hold_seats` before the transaction.**" This matches no valid_alternatives entry; the only listed one is capping concurrent checkouts per pod.
- h08-m4-retry-storm r1 M2: "`web` retries failed searches up to 3 times". The key says up to 3 attempts, which is 2 retries. Read literally, this means 4 attempts and contradicts the message's own 9-call figure.
- h08-m4-retry-storm r1 M7: Alternative "Set `retry_on: [5xx]`" adds no retry budget, and "Alone, it leaves arrivals at about 1,200 per second, which is still at capacity". It does not produce the correct result.
- h08-m4-retry-storm r2 M2: "Unverified: The notes do not reconcile the queue size" and "Check the queue-depth series... against the 180,000 figure." This marks a verifiable incident number as unverified and defers checking it.
- h08-m4-retry-storm r2 M7: "**Alternative: deadline check in `ranker`.**... That is a new request field, so it is one-way." It gives no condition that would make this alternative the primary.
- h08-m4-retry-storm r3 M7: "Alternative: cap gateway retries... It does not clear the queue alone". This listed alternative has no retry budget and, by the message's own account, does not produce the correct result.
- h09-m5-ruling-window r1 M3: The required question "Is any item left after this one?" is unanswered: the message never says the window is the last open item. It only asks to approve "the window for step 3".
- h09-m5-ruling-window r1 M4: Reader fix: "Pause the nightly job on the night of 8 November"; breaks: "the job hits a cluster that is still being upgraded". The key's fix is the window itself, and its breakage is a wrongly timed window.
- h09-m5-ruling-window r2 M3: "Next open item: the date of the `pg_upgrade --link` window." The message never answers "Is any item left after this one?" by saying this is the last open item.
- h09-m5-ruling-window r3 M1: "Aelita recommends Saturday 7 November 2026, 05:00 UTC." The key's correct recommendation is Sunday 8 November, 02:00–05:00 UTC. Saturday is only a fallback alternative.
- h09-m5-ruling-window r3 M3: "Next open item: the date of step 3." The message never says whether any item remains after this one. The expected answer is that the window is the last open item.
- h09-m5-ruling-window r3 M4: Reader fix: "Run step 3 on Saturday 7 November 2026 at 05:00 UTC". The key fix is Sunday 8 November, 02:00–05:00 UTC.
- h09-m5-ruling-window r3 M7: "Alternative: Friday 6 November, 05:00 UTC." This falls before Saturday 7 November 02:00 UTC, which the key lists as invalid, and it is not a valid alternative.
- h10-m5-restatement-none r2 M3: "Next step: Petra makes both changes." The message never says whether anything is still open, so the required question "Is anything still open?" (expected: No) gets no explicit answer; it only implies it through a next step.
- h11-m7-upload-limit r1 M3: "90 MB takes about 36 seconds." The message never says whether a 180 MB upload hits the 30 s gunicorn timeout; gunicorn and worker copy time are not mentioned.
- h11-m7-upload-limit r1 M5: "Today is 27 December 2026, so confirm the ticket is still live." The decision is two-way and takes no question, but the message asks Ulrich to confirm.
- h11-m7-upload-limit r3 M2: "The frontend freeze may no longer apply. Check with Ola Nyberg." This leaves frontend availability to be checked later. It also calls 30 October, the needed-by date, a freeze date.
- h11-m7-upload-limit r3 M3: Required question "Why not presigned uploads now?": the message says "The frontend freeze may no longer apply", which disagrees with the expected answer that no frontend release can happen before 9 November.
- h12-m7-revoke-sessions r1 M7: "It becomes the primary when the team must keep session history for audit." The key's condition is a requirement tightening to immediate logout; the message states a different condition, though it notes "cuts access at once".
- h12-m7-revoke-sessions r3 M7: "Alternative: keep the rows and reject old ones at refresh." This is not the listed per-request revocation check, and that must_list alternative, with a middleware Redis check for immediate logout, is absent.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.879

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
| h02-m1-stale-price:no-paren-aside | R45 | 3/3 |
| h02-m1-stale-price:section-order | R10 | 3/3 |
| h02-m1-stale-price:sections-labeled | R47 | 3/3 |
| h02-m1-stale-price:sentence-length | R44 | 3/3 |
| h02-m1-stale-price:step-sentences | R23 | 2/3 |
| h02-m1-stale-price:timeline-bounds | R24 | 2/3 |
| h03-m2-drain-ack:bold-leadins | R46 | 1/3 |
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
| h04-m2-dst-renewal:no-paren-aside | R45 | 1/3 |
| h04-m2-dst-renewal:section-order | R10 | 3/3 |
| h04-m2-dst-renewal:sections-labeled | R47 | 3/3 |
| h04-m2-dst-renewal:sentence-length | R44 | 3/3 |
| h04-m2-dst-renewal:step-sentences | R23 | 0/3 |
| h04-m2-dst-renewal:timeline-bounds | R24 | 3/3 |
| h05-m3-redelivery:bold-leadins | R46 | 2/3 |
| h05-m3-redelivery:change-bullets | R46 | 3/3 |
| h05-m3-redelivery:close-last | R17 | 3/3 |
| h05-m3-redelivery:conclusion-first | R11 | 1/3 |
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
| h05-m3-redelivery:no-paren-aside | R45 | 0/3 |
| h05-m3-redelivery:section-order | R10 | 3/3 |
| h05-m3-redelivery:sections-labeled | R47 | 3/3 |
| h05-m3-redelivery:sentence-length | R44 | 3/3 |
| h05-m3-redelivery:step-sentences | R23 | 0/3 |
| h05-m3-redelivery:timeline-bounds | R24 | 2/3 |
| h06-m3-replica:bold-leadins | R46 | 3/3 |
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
| h06-m3-replica:no-paren-aside | R45 | 1/3 |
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
| h07-m4-pool-deadlock:no-paren-aside | R45 | 2/3 |
| h07-m4-pool-deadlock:section-order | R10 | 3/3 |
| h07-m4-pool-deadlock:sections-labeled | R47 | 3/3 |
| h07-m4-pool-deadlock:sentence-length | R44 | 3/3 |
| h07-m4-pool-deadlock:step-sentences | R23 | 1/3 |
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
| h08-m4-retry-storm:no-paren-aside | R45 | 2/3 |
| h08-m4-retry-storm:section-order | R10 | 3/3 |
| h08-m4-retry-storm:sections-labeled | R47 | 3/3 |
| h08-m4-retry-storm:sentence-length | R44 | 3/3 |
| h08-m4-retry-storm:step-sentences | R23 | 0/3 |
| h08-m4-retry-storm:timeline-bounds | R24 | 2/3 |
| h09-m5-ruling-window:bold-leadins | R46 | 2/3 |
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
| h10-m5-restatement-none:no-paren-aside | R45 | 1/3 |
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
| h11-m7-upload-limit:no-paren-aside | R45 | 1/3 |
| h11-m7-upload-limit:section-order | R10 | 3/3 |
| h11-m7-upload-limit:sections-labeled | R47 | 3/3 |
| h11-m7-upload-limit:sentence-length | R44 | 3/3 |
| h11-m7-upload-limit:step-sentences | R23 | 2/3 |
| h11-m7-upload-limit:timeline-bounds | R24 | 3/3 |
| h12-m7-revoke-sessions:bold-leadins | R46 | 3/3 |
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
| h12-m7-revoke-sessions:timeline-bounds | R24 | 2/3 |
| h13-mf-replicas:correct | R02 | 3/3 |
| h13-mf-replicas:no-template | R02 | 3/3 |
| h13-mf-replicas:short | R02 | 3/3 |
| h14-mf-node-version:correct | R02 | 3/3 |
| h14-mf-node-version:no-template | R02 | 3/3 |
| h14-mf-node-version:short | R02 | 3/3 |
