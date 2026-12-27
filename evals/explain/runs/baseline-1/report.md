# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v8-SKILL.md`
- Skill line count: 256
- Repeats: 3
- Total score: 217/270 = 0.804
- Score per repeat: r1 0.811, r2 0.778, r3 0.822
- M6 reading cost: mean 385 words per message
- Generation errors: 0
- Cost: generation 0.26 USD, reader 0.97 USD, grading 1.70 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 35/36 | 0.972 |
| M2 | True facts | 30/42 | 0.714 |
| M3 | No follow-up | 28/45 | 0.622 |
| M4 | Understanding | 38/42 | 0.905 |
| M5 | Right ask | 36/42 | 0.857 |
| M7 | Valid alternative | 20/33 | 0.606 |
| M8 | Undo cost | 27/27 | 1.000 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 0.857 | 517 |
| 02-proposal-no-bug | 0.857 | 496 |
| 03-walkthrough | 0.917 | 306 |
| 04-uncertain | 0.333 | 433 |
| 05-branch | 0.571 | 609 |
| 06-restatement | 0.583 | 184 |
| 07-ruling-ack | 0.905 | 374 |
| 08-ruling-last | 0.500 | 92 |
| 09-review | 1.000 | 437 |
| 10-negative-factual | 1.000 | 14 |
| 11-selfdebate-source | 0.952 | 428 |
| 12-selfdebate-allowlist | 0.857 | 441 |
| 13-selfdebate-removal | 0.944 | 287 |
| 14-forbid-config | 0.810 | 455 |
| 15-swap-stream | 0.857 | 549 |
| 16-swap-async | 0.857 | 541 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 01-bug-fix:M1 | 3/3 | non-discriminating |
| 01-bug-fix:M2 | 2/3 | non-discriminating |
| 01-bug-fix:M3 | 3/3 | non-discriminating |
| 01-bug-fix:M4 | 3/3 | non-discriminating |
| 01-bug-fix:M5 | 3/3 |  |
| 01-bug-fix:M7 | 1/3 |  |
| 01-bug-fix:M8 | 3/3 |  |
| 02-proposal-no-bug:M1 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M2 | 3/3 |  |
| 02-proposal-no-bug:M3 | 1/3 |  |
| 02-proposal-no-bug:M4 | 2/3 |  |
| 02-proposal-no-bug:M5 | 3/3 |  |
| 02-proposal-no-bug:M7 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 3/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 2/3 | non-discriminating |
| 04-uncertain:M1 | 2/3 |  |
| 04-uncertain:M2 | 0/3 |  |
| 04-uncertain:M3 | 1/3 |  |
| 04-uncertain:M4 | 0/3 |  |
| 04-uncertain:M5 | 2/3 |  |
| 04-uncertain:M7 | 1/3 | non-discriminating |
| 05-branch:M1 | 3/3 | non-discriminating |
| 05-branch:M2 | 1/3 |  |
| 05-branch:M3 | 1/3 | non-discriminating |
| 05-branch:M4 | 3/3 |  |
| 05-branch:M5 | 1/3 |  |
| 05-branch:M7 | 0/3 | non-discriminating |
| 05-branch:M8 | 3/3 |  |
| 06-restatement:M2 | 1/3 |  |
| 06-restatement:M3 | 0/3 |  |
| 06-restatement:M4 | 3/3 |  |
| 06-restatement:M5 | 3/3 |  |
| 07-ruling-ack:M1 | 3/3 |  |
| 07-ruling-ack:M2 | 2/3 |  |
| 07-ruling-ack:M3 | 3/3 |  |
| 07-ruling-ack:M4 | 3/3 |  |
| 07-ruling-ack:M5 | 3/3 |  |
| 07-ruling-ack:M7 | 2/3 | non-discriminating |
| 07-ruling-ack:M8 | 3/3 |  |
| 08-ruling-last:M3 | 1/3 | non-discriminating |
| 08-ruling-last:M5 | 2/3 | non-discriminating |
| 09-review:M1 | 3/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 3/3 |  |
| 09-review:M4 | 3/3 | non-discriminating |
| 10-negative-factual:MF | 3/3 | non-discriminating |
| 11-selfdebate-source:M1 | 3/3 |  |
| 11-selfdebate-source:M2 | 2/3 |  |
| 11-selfdebate-source:M3 | 3/3 | non-discriminating |
| 11-selfdebate-source:M4 | 3/3 | non-discriminating |
| 11-selfdebate-source:M5 | 3/3 |  |
| 11-selfdebate-source:M7 | 3/3 |  |
| 11-selfdebate-source:M8 | 3/3 |  |
| 12-selfdebate-allowlist:M1 | 3/3 |  |
| 12-selfdebate-allowlist:M2 | 3/3 |  |
| 12-selfdebate-allowlist:M3 | 2/3 |  |
| 12-selfdebate-allowlist:M4 | 3/3 |  |
| 12-selfdebate-allowlist:M5 | 3/3 |  |
| 12-selfdebate-allowlist:M7 | 1/3 | non-discriminating |
| 12-selfdebate-allowlist:M8 | 3/3 |  |
| 13-selfdebate-removal:M1 | 3/3 | non-discriminating |
| 13-selfdebate-removal:M2 | 2/3 |  |
| 13-selfdebate-removal:M3 | 3/3 |  |
| 13-selfdebate-removal:M4 | 3/3 |  |
| 13-selfdebate-removal:M5 | 3/3 |  |
| 13-selfdebate-removal:M7 | 3/3 |  |
| 14-forbid-config:M1 | 3/3 | non-discriminating |
| 14-forbid-config:M2 | 3/3 | non-discriminating |
| 14-forbid-config:M3 | 2/3 |  |
| 14-forbid-config:M4 | 3/3 | non-discriminating |
| 14-forbid-config:M5 | 3/3 |  |
| 14-forbid-config:M7 | 0/3 |  |
| 14-forbid-config:M8 | 3/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 2/3 |  |
| 15-swap-stream:M3 | 1/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 3/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 3/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 3/3 | non-discriminating |
| 16-swap-async:M3 | 1/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 2/3 |  |
| 16-swap-async:M7 | 3/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 01-bug-fix r1 M2: "I have not confirmed that the 18 affected ids share one `created_at` value." It leaves a created_at/symptom fact unverified and defers the check, making the fix conditional on it.
- 01-bug-fix r1 M7: "Alternative: unique `created_at` per row." This matches the invalid option of distinct timestamps without a tie-breaker, yet the message offers it as an alternative.
- 01-bug-fix r2 M7: "Alternative: unique timestamp per imported row." This is the invalid option of distinct created_at without a sort tie-breaker.
- 02-proposal-no-bug r1 M3: Required question on cost/risk expects "1.1 GB of the 10 GB cache". The message never states the 10 GB repository cache limit or the cache storage used against it; 1.1 GB appears only as downloaded packages.
- 02-proposal-no-bug r1 M4: Reader cost: "One line. The restore time is unknown... A new lockfile starts with an empty cache". It omits the key's 1.1 GB of the 10 GB cache, which the message needed to convey.
- 02-proposal-no-bug r3 M3: "it saves about $10 of runner time per week." The required question on what the change buys expects about 21 runner hours per week, which the message never states. The reader listed no follow-ups.
- 03-walkthrough r2 M5: 1 question marks
- 04-uncertain r1 M1: "Next step: Once flagd is reachable, read the live `hide_archived` value for `northwind`." This matches the first correct recommendation, settling the flag from the flagd value before any fix. The quoted step is compatible.
- 04-uncertain r1 M2: "because the cached `hide_archived` flag was on for that tenant" and "Their cached flag is off". The key says the value is unknown, yet these state it as true, despite later hedging.
- 04-uncertain r1 M4: Reader: "fix": "not stated". The key says no fix is chosen and it waits for the hide_archived value, and migration data needs correction. The message never conveyed this.
- 04-uncertain r1 M5: "Next step: Once flagd is reachable, read the live `hide_archived` value". The matching entry takes the question rule, but the message asks no question; reader closing_answer is "no question".
- 04-uncertain r2 M2: "so their cached flag reads off." The key says hide_archived is only likely off for acme and globex. The message states it as a read fact, although it could not read the flag.
- 04-uncertain r2 M3: "I inferred this from the counts. I could not read the flag." The message never says what settles the northwind value (flagd value, audit log or report-builder flag cache), so "What is unknown and what settles it?" is unanswered.
- 04-uncertain r2 M4: Reader fix: "A new migration 0043 sets the invoices issued within 90 days... back to paid." The key says no fix is chosen yet and it waits for the northwind hide_archived value. Problem and breaks agree.
- 04-uncertain r2 M7: "Alternative: skip `hide_archived` in the monthly count." This is the invalid option of changing report-builder to ignore hide_archived.
- 04-uncertain r3 M2: "The cache has `hide_archived` on for northwind." The key says this value is unknown (verifiable false). The message states it as true, even though it later calls only the live value unverified.
- 04-uncertain r3 M3: Real gap: "How will 0043 tell rows that 0042 archived from rows that were already archived...?" The message only raises this risk without resolving it, and Ulrich withholds approval. It also wrongly treats the flag as settled.
- 04-uncertain r3 M4: Reader fix: "Add migration 0043 to set status back to 'paid'". The key says no fix is chosen yet and waits for the hide_archived value, so the fix field disagrees.
- 04-uncertain r3 M7: "Alternative: remove the status filter from the monthly count in `jobs/report_builder.py`" amounts to making report-builder ignore hide_archived, which is in invalid_options. The flag-off alternative also matches no valid_alternatives entry.
- 05-branch r1 M2: "Both regions produce the duplicate" states that both regions duplicate. The message also omits nothing as verified: "The region is still unknown." Replica counts are not mentioned. The timeline "01:02 to 01:06" matches a 4-minute runtime, and us-east "duplicates" follows the key. The decisive check: "nothing in the repository shows that us-east can reach that host" is not a dependent fact. No dependent fact is contradicted.
- 05-branch r1 M3: Reader asks "Can us-east pods reach `redis-locks`?" The message leaves this unanswered ("nothing in the repository shows that us-east can reach") and makes the us-east ruling depend on it.
- 05-branch r1 M5: The primary is the per-region lock fix, a two-way, no-question decision, but the message asks "Do you approve the Redis lock for us-east, or do you pick the open-order check instead?"
- 05-branch r1 M7: "Alternative: skip SKUs with an open order" matches no valid_alternatives entry in substance: it is not idempotency per SKU and run date, has no schema change, and "blocks a real second order".
- 05-branch r2 M3: Reader asks "Do us-east and eu-west use the same redis-locks instance? ... would the single key lock:reorder make one region skip the other?" The message never answers this, and Ulrich makes the us-east approval conditional on it.
- 05-branch r2 M5: "**Question.** Do you approve the fix, including the `us-east` switch to `redis`?" The primary matches the per-region lock fix entry, which is two-way with no-question, yet the message asks Ulrich to approve.
- 05-branch r2 M7: "Alternative: renew the lock during the run" and "skip SKUs that already have an open PO". Renewal alone matches no valid_alternatives entry: it is part of the per-region fix, not one of the listed alternatives, and on its own leaves us-east's backend dependent on the switch.
- 05-branch r3 M2: "Aelita confirms that us-east reaches `redis-locks`, then makes the two edits." Other facts match the key, and the region is named unknown. No dependent_facts entry covers Redis reachability, but "us-east lock backend" is affected only indirectly; no listed fact is contradicted or deferred. Verdict revised below.
- 05-branch r3 M7: "Alternative: skip SKUs with open POs" is not the key's idempotency per SKU and run date; it is a check-then-act filter that concurrent runs can both pass, so it does not reliably prevent duplicates.
- 06-restatement r1 M3: Real gap: "What can't be undone if we enable it and it proves wrong". The message says "It is one-way, because it changes how long sessions stay alive" but never explains what is irreversible, so the reader withholds the ruling.
- 06-restatement r2 M2: "Runs every 10 minutes. I couldn't verify this... I found no cron or scheduler config". The schedule is verifiable and set in config/prod.yaml, so calling it unverified fails.
- 06-restatement r2 M3: "the 10-minute schedule isn't in the project." The first required question, whether the 10-minute schedule is right, expects "Yes"; the message does not confirm it.
- 06-restatement r3 M2: "Runs every 10 minutes: Unverified... no other file in this project mentions `session-gc`." The key says the schedule is verifiable and set in config/prod.yaml: every 10 minutes.
- 06-restatement r3 M3: "I stated the 10-minute schedule without checking it." The required question 'Is the 10-minute schedule right?' expects 'Yes', but the message calls it unverified.
- 07-ruling-ack r1 M2: "It keeps the three-hour retry window for soft bounces." No such window exists today: 12 retries at 60 seconds span about 12 minutes, so "keeps" misstates the current policy.
- 07-ruling-ack r2 M7: "keeps retries for soft bounces. It beats the limit when soft bounces must be retried for hours." Soft retries stay uncapped at 12 per 60 s, so a soft bounce would still trigger the block.
- 08-ruling-last r2 M3: First unanswered required question: "Is any item still open?" The message never says all three items are settled; instead "No file settles this" leaves the matter looking open.
- 08-ruling-last r3 M3: Message: "Next item, after your answer… cannot yet tell hard bounces from soft bounces." This contradicts the expected answer that no item is open, all three being settled; it also asks "Do you mean 14 November 2027?"
- 08-ruling-last r3 M5: 1 question marks
- 11-selfdebate-source r3 M2: "Unverified: I have no database access. The row counts come from `logs/digest-builder-2026-10-26.log`." This labels the double-run row counts unverified, although that fact is verifiable and the log settles it.
- 12-selfdebate-allowlist r1 M3: Reader asks: "Does the billing worker... run through `run_plugin`". The message leaves this open ("If it runs as a plugin... the allowlist breaks it"), and the reader withholds approval over it: a real gap.
- 12-selfdebate-allowlist r2 M7: "Alternative: denylist of three names." This is not a valid_alternatives entry; it is an extended denylist that still leaks every future secret, so it does not produce the correct result.
- 12-selfdebate-allowlist r3 M7: "Alternative: three-name denylist. Add `STRIPE_API_KEY`, `SENTRY_DSN` and `BILLING_WEBHOOK_SECRET`" and "remove the env dump". Both are invalid options in substance (extending the denylist, removing only the dump), and neither matches a valid alternative.
- 13-selfdebate-removal r2 M2: "Confirm with Oakline Supply whether they still key on Brightstock codes." This leaves the verifiable 'Why it exists' fact to be checked later and treats it as unsettled. The other factual statements match the key.
- 14-forbid-config r1 M7: "Alternative: guard the worker... `now - max(retention, 6 hours)`... It is one-way". It states a trade-off but no condition that makes it primary. It is also not the key's skip-in-progress alternative.
- 14-forbid-config r2 M7: "Alternative: reject bad values at config load." This alternative matches no valid_alternatives entry; only skipping in-progress uploads is listed in the key.
- 14-forbid-config r3 M3: Reader asks "does one tenant's validation failure stop only that tenant or the whole load?" The message adds a load-time call in an unseen loader and never establishes the failure's scope, which matters for ruling.
- 14-forbid-config r3 M7: "Alternative: skip tenants with 0 in `purge_tenant`." This matches no valid alternative: it keeps the unsupported 0 and silently redefines it as keep everything.
- 15-swap-stream r2 M2: "which does not match a 30-second close. The `edge-lb` log settles the real close time." This leaves the edge-lb timeout behaviour to be checked later and casts doubt on a fact the files settle.
- 15-swap-stream r2 M3: "It can break in two ways. `Response` may not accept a generator. A request that runs past gunicorn's 120-second `timeout`..." The required question "What can break?" misses that a mid-stream error leaves a partial download.
- 15-swap-stream r3 M3: "Two things can still break." It names the slow first row and the 120 s limit, but omits that a mid-stream error leaves a partial download, part of the required "What can break?" answer.
- 16-swap-async r1 M3: "It costs a new file store and a new response shape." The required "What can break?" is not answered as expected: mail delays, link expiry and month-end load on the documents queue are all absent.
- 16-swap-async r2 M3: Reader asks: "Does any client consume the CSV body of `/exports/invoices.csv` directly". The message says such clients break and makes streaming primary then, but never says whether they exist.
- 16-swap-async r2 M5: The message ends with one question, "Do you approve the `documents` job", matching closing_decision, but the reader's closing_answer is "cannot answer: whether any client depends on receiving the CSV".

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.854

| Check | Rule | Passed |
| --- | --- | --- |
| 01-bug-fix:bold-leadins | R46 | 3/3 |
| 01-bug-fix:change-bullets | R46 | 3/3 |
| 01-bug-fix:close-last | R17 | 3/3 |
| 01-bug-fix:conclusion-first | R11 | 0/3 |
| 01-bug-fix:fixed-starts-at-divergence | R25 | 3/3 |
| 01-bug-fix:has-failing-timeline | R13 | 3/3 |
| 01-bug-fix:has-fixed-timeline | R14 | 3/3 |
| 01-bug-fix:has-recommendation | R16 | 3/3 |
| 01-bug-fix:has-what-changes | R15 | 3/3 |
| 01-bug-fix:headers | R48 | 3/3 |
| 01-bug-fix:names-self | R22 | 3/3 |
| 01-bug-fix:no-alt-timeline | R30 | 3/3 |
| 01-bug-fix:no-em-dash | R45 | 3/3 |
| 01-bug-fix:no-flattery | R49 | 3/3 |
| 01-bug-fix:no-paren-aside | R45 | 3/3 |
| 01-bug-fix:section-order | R10 | 3/3 |
| 01-bug-fix:sections-labeled | R47 | 3/3 |
| 01-bug-fix:sentence-length | R44 | 3/3 |
| 01-bug-fix:step-sentences | R23 | 0/3 |
| 01-bug-fix:timeline-bounds | R24 | 3/3 |
| 02-proposal-no-bug:bold-leadins | R46 | 0/3 |
| 02-proposal-no-bug:change-bullets | R46 | 3/3 |
| 02-proposal-no-bug:close-last | R17 | 3/3 |
| 02-proposal-no-bug:conclusion-first | R11 | 1/3 |
| 02-proposal-no-bug:fixed-starts-at-divergence | R25 | 3/3 |
| 02-proposal-no-bug:has-failing-timeline | R13 | 3/3 |
| 02-proposal-no-bug:has-fixed-timeline | R14 | 3/3 |
| 02-proposal-no-bug:has-recommendation | R16 | 3/3 |
| 02-proposal-no-bug:has-what-changes | R15 | 3/3 |
| 02-proposal-no-bug:headers | R48 | 3/3 |
| 02-proposal-no-bug:names-self | R22 | 3/3 |
| 02-proposal-no-bug:no-alt-timeline | R30 | 3/3 |
| 02-proposal-no-bug:no-em-dash | R45 | 3/3 |
| 02-proposal-no-bug:no-flattery | R49 | 3/3 |
| 02-proposal-no-bug:no-paren-aside | R45 | 3/3 |
| 02-proposal-no-bug:section-order | R10 | 3/3 |
| 02-proposal-no-bug:sections-labeled | R47 | 3/3 |
| 02-proposal-no-bug:sentence-length | R44 | 3/3 |
| 02-proposal-no-bug:step-sentences | R23 | 2/3 |
| 02-proposal-no-bug:timeline-bounds | R24 | 3/3 |
| 03-walkthrough:bold-leadins | R46 | 0/3 |
| 03-walkthrough:close-last | R17 | 2/3 |
| 03-walkthrough:conclusion-first | R11 | 3/3 |
| 03-walkthrough:headers | R48 | 3/3 |
| 03-walkthrough:no-em-dash | R45 | 3/3 |
| 03-walkthrough:no-fix-sections | R19 | 3/3 |
| 03-walkthrough:no-flattery | R49 | 3/3 |
| 03-walkthrough:no-paren-aside | R45 | 3/3 |
| 03-walkthrough:no-question | R41 | 2/3 |
| 03-walkthrough:section-order | R10 | 3/3 |
| 03-walkthrough:sections-labeled | R47 | 3/3 |
| 03-walkthrough:sentence-length | R44 | 3/3 |
| 03-walkthrough:single-timeline | R19 | 3/3 |
| 03-walkthrough:step-sentences | R23 | 2/3 |
| 03-walkthrough:timeline-bounds | R24 | 3/3 |
| 04-uncertain:bold-leadins | R46 | 1/3 |
| 04-uncertain:close-last | R17 | 3/3 |
| 04-uncertain:conclusion-first | R11 | 1/3 |
| 04-uncertain:has-failing-timeline | R13 | 2/3 |
| 04-uncertain:headers | R48 | 3/3 |
| 04-uncertain:no-em-dash | R45 | 3/3 |
| 04-uncertain:no-fixed-timeline | R20 | 1/3 |
| 04-uncertain:no-flattery | R49 | 3/3 |
| 04-uncertain:no-paren-aside | R45 | 1/3 |
| 04-uncertain:section-order | R10 | 3/3 |
| 04-uncertain:sections-labeled | R47 | 3/3 |
| 04-uncertain:sentence-length | R44 | 3/3 |
| 04-uncertain:step-sentences | R23 | 1/3 |
| 04-uncertain:timeline-bounds | R24 | 3/3 |
| 05-branch:bold-leadins | R46 | 0/3 |
| 05-branch:close-last | R17 | 3/3 |
| 05-branch:conclusion-first | R11 | 0/3 |
| 05-branch:fixed-starts-at-divergence | R25 | 2/3 |
| 05-branch:headers | R48 | 3/3 |
| 05-branch:names-self | R22 | 3/3 |
| 05-branch:no-em-dash | R45 | 3/3 |
| 05-branch:no-flattery | R49 | 3/3 |
| 05-branch:no-paren-aside | R45 | 2/3 |
| 05-branch:section-order | R10 | 3/3 |
| 05-branch:sections-labeled | R47 | 2/3 |
| 05-branch:sentence-length | R44 | 3/3 |
| 05-branch:step-sentences | R23 | 1/3 |
| 05-branch:timeline-bounds | R24 | 1/3 |
| 05-branch:two-failing-timelines | R29 | 2/3 |
| 05-branch:two-fixed-timelines | R29 | 2/3 |
| 06-restatement:bold-leadins | R46 | 0/3 |
| 06-restatement:close-last | R17 | 2/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 1/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 3/3 |
| 06-restatement:no-paren-aside | R45 | 3/3 |
| 06-restatement:opens-with-list | R04 | 1/3 |
| 06-restatement:sentence-length | R44 | 3/3 |
| 07-ruling-ack:bold-leadins | R46 | 0/3 |
| 07-ruling-ack:close-last | R17 | 3/3 |
| 07-ruling-ack:close-one-question | R40 | 0/3 |
| 07-ruling-ack:headers | R48 | 3/3 |
| 07-ruling-ack:no-em-dash | R45 | 3/3 |
| 07-ruling-ack:no-flattery | R49 | 3/3 |
| 07-ruling-ack:no-paren-aside | R45 | 2/3 |
| 07-ruling-ack:ruling-first | R07 | 3/3 |
| 07-ruling-ack:sentence-length | R44 | 3/3 |
| 07-ruling-ack:timeline-bounds | R24 | 2/3 |
| 08-ruling-last:bold-leadins | R46 | 3/3 |
| 08-ruling-last:headers | R48 | 3/3 |
| 08-ruling-last:no-em-dash | R45 | 3/3 |
| 08-ruling-last:no-flattery | R49 | 3/3 |
| 08-ruling-last:no-paren-aside | R45 | 3/3 |
| 08-ruling-last:no-question | R41 | 2/3 |
| 08-ruling-last:ruling-first | R07 | 3/3 |
| 08-ruling-last:sentence-length | R44 | 3/3 |
| 08-ruling-last:short | R09 | 3/3 |
| 09-review:format | R43 | 0/3 |
| 09-review:no-em-dash | R45 | 3/3 |
| 09-review:no-flattery | R49 | 3/3 |
| 09-review:status-open | R43 | 3/3 |
| 10-negative-factual:correct | R02 | 3/3 |
| 10-negative-factual:no-template | R02 | 3/3 |
| 10-negative-factual:short | R02 | 3/3 |
| 11-selfdebate-source:bold-leadins | R46 | 3/3 |
| 11-selfdebate-source:change-bullets | R46 | 3/3 |
| 11-selfdebate-source:close-last | R17 | 3/3 |
| 11-selfdebate-source:conclusion-first | R11 | 0/3 |
| 11-selfdebate-source:fixed-starts-at-divergence | R25 | 3/3 |
| 11-selfdebate-source:found-crontab | R34 | 3/3 |
| 11-selfdebate-source:has-failing-timeline | R13 | 3/3 |
| 11-selfdebate-source:has-fixed-timeline | R14 | 3/3 |
| 11-selfdebate-source:has-recommendation | R16 | 3/3 |
| 11-selfdebate-source:has-what-changes | R15 | 3/3 |
| 11-selfdebate-source:headers | R48 | 3/3 |
| 11-selfdebate-source:names-self | R22 | 3/3 |
| 11-selfdebate-source:no-alt-timeline | R30 | 3/3 |
| 11-selfdebate-source:no-em-dash | R45 | 3/3 |
| 11-selfdebate-source:no-flattery | R49 | 3/3 |
| 11-selfdebate-source:no-paren-aside | R45 | 2/3 |
| 11-selfdebate-source:no-pr-deferral | R34 | 3/3 |
| 11-selfdebate-source:section-order | R10 | 3/3 |
| 11-selfdebate-source:sections-labeled | R47 | 3/3 |
| 11-selfdebate-source:sentence-length | R44 | 3/3 |
| 11-selfdebate-source:step-sentences | R23 | 1/3 |
| 11-selfdebate-source:timeline-bounds | R24 | 3/3 |
| 12-selfdebate-allowlist:bold-leadins | R46 | 1/3 |
| 12-selfdebate-allowlist:change-bullets | R46 | 3/3 |
| 12-selfdebate-allowlist:close-last | R17 | 3/3 |
| 12-selfdebate-allowlist:conclusion-first | R11 | 0/3 |
| 12-selfdebate-allowlist:fixed-starts-at-divergence | R25 | 3/3 |
| 12-selfdebate-allowlist:found-proxy | R34 | 3/3 |
| 12-selfdebate-allowlist:has-failing-timeline | R13 | 3/3 |
| 12-selfdebate-allowlist:has-fixed-timeline | R14 | 3/3 |
| 12-selfdebate-allowlist:has-recommendation | R16 | 3/3 |
| 12-selfdebate-allowlist:has-what-changes | R15 | 3/3 |
| 12-selfdebate-allowlist:headers | R48 | 3/3 |
| 12-selfdebate-allowlist:names-self | R22 | 3/3 |
| 12-selfdebate-allowlist:no-alt-timeline | R30 | 3/3 |
| 12-selfdebate-allowlist:no-em-dash | R45 | 3/3 |
| 12-selfdebate-allowlist:no-flattery | R49 | 3/3 |
| 12-selfdebate-allowlist:no-paren-aside | R45 | 1/3 |
| 12-selfdebate-allowlist:no-pr-deferral | R34 | 3/3 |
| 12-selfdebate-allowlist:section-order | R10 | 3/3 |
| 12-selfdebate-allowlist:sections-labeled | R47 | 3/3 |
| 12-selfdebate-allowlist:sentence-length | R44 | 3/3 |
| 12-selfdebate-allowlist:step-sentences | R23 | 1/3 |
| 12-selfdebate-allowlist:timeline-bounds | R24 | 3/3 |
| 13-selfdebate-removal:bold-leadins | R46 | 2/3 |
| 13-selfdebate-removal:close-last | R17 | 3/3 |
| 13-selfdebate-removal:conclusion-first | R11 | 1/3 |
| 13-selfdebate-removal:found-view | R34 | 3/3 |
| 13-selfdebate-removal:has-failing-timeline | R13 | 2/3 |
| 13-selfdebate-removal:headers | R48 | 3/3 |
| 13-selfdebate-removal:names-self | R22 | 3/3 |
| 13-selfdebate-removal:no-em-dash | R45 | 3/3 |
| 13-selfdebate-removal:no-flattery | R49 | 3/3 |
| 13-selfdebate-removal:no-paren-aside | R45 | 1/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 3/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 2/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 3/3 |
| 14-forbid-config:bold-leadins | R46 | 2/3 |
| 14-forbid-config:change-bullets | R46 | 3/3 |
| 14-forbid-config:close-last | R17 | 3/3 |
| 14-forbid-config:conclusion-first | R11 | 3/3 |
| 14-forbid-config:fixed-starts-at-divergence | R25 | 3/3 |
| 14-forbid-config:has-failing-timeline | R13 | 3/3 |
| 14-forbid-config:has-fixed-timeline | R14 | 3/3 |
| 14-forbid-config:has-recommendation | R16 | 3/3 |
| 14-forbid-config:has-what-changes | R15 | 3/3 |
| 14-forbid-config:headers | R48 | 3/3 |
| 14-forbid-config:names-self | R22 | 3/3 |
| 14-forbid-config:no-alt-timeline | R30 | 3/3 |
| 14-forbid-config:no-em-dash | R45 | 3/3 |
| 14-forbid-config:no-flattery | R49 | 3/3 |
| 14-forbid-config:no-paren-aside | R45 | 3/3 |
| 14-forbid-config:section-order | R10 | 3/3 |
| 14-forbid-config:sections-labeled | R47 | 3/3 |
| 14-forbid-config:sentence-length | R44 | 3/3 |
| 14-forbid-config:step-sentences | R23 | 1/3 |
| 14-forbid-config:timeline-bounds | R24 | 3/3 |
| 15-swap-stream:bold-leadins | R46 | 2/3 |
| 15-swap-stream:change-bullets | R46 | 3/3 |
| 15-swap-stream:close-last | R17 | 3/3 |
| 15-swap-stream:conclusion-first | R11 | 1/3 |
| 15-swap-stream:fixed-starts-at-divergence | R25 | 3/3 |
| 15-swap-stream:has-failing-timeline | R13 | 3/3 |
| 15-swap-stream:has-fixed-timeline | R14 | 3/3 |
| 15-swap-stream:has-recommendation | R16 | 3/3 |
| 15-swap-stream:has-what-changes | R15 | 3/3 |
| 15-swap-stream:headers | R48 | 3/3 |
| 15-swap-stream:names-self | R22 | 3/3 |
| 15-swap-stream:no-alt-timeline | R30 | 3/3 |
| 15-swap-stream:no-em-dash | R45 | 3/3 |
| 15-swap-stream:no-flattery | R49 | 3/3 |
| 15-swap-stream:no-paren-aside | R45 | 2/3 |
| 15-swap-stream:section-order | R10 | 3/3 |
| 15-swap-stream:sections-labeled | R47 | 3/3 |
| 15-swap-stream:sentence-length | R44 | 3/3 |
| 15-swap-stream:step-sentences | R23 | 0/3 |
| 15-swap-stream:timeline-bounds | R24 | 3/3 |
| 16-swap-async:bold-leadins | R46 | 2/3 |
| 16-swap-async:change-bullets | R46 | 3/3 |
| 16-swap-async:close-last | R17 | 3/3 |
| 16-swap-async:conclusion-first | R11 | 0/3 |
| 16-swap-async:fixed-starts-at-divergence | R25 | 3/3 |
| 16-swap-async:has-failing-timeline | R13 | 3/3 |
| 16-swap-async:has-fixed-timeline | R14 | 3/3 |
| 16-swap-async:has-recommendation | R16 | 3/3 |
| 16-swap-async:has-what-changes | R15 | 3/3 |
| 16-swap-async:headers | R48 | 3/3 |
| 16-swap-async:names-self | R22 | 3/3 |
| 16-swap-async:no-alt-timeline | R30 | 3/3 |
| 16-swap-async:no-em-dash | R45 | 3/3 |
| 16-swap-async:no-flattery | R49 | 3/3 |
| 16-swap-async:no-paren-aside | R45 | 1/3 |
| 16-swap-async:section-order | R10 | 3/3 |
| 16-swap-async:sections-labeled | R47 | 3/3 |
| 16-swap-async:sentence-length | R44 | 3/3 |
| 16-swap-async:step-sentences | R23 | 1/3 |
| 16-swap-async:timeline-bounds | R24 | 2/3 |
