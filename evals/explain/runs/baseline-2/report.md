# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v8-SKILL.md`
- Skill line count: 256
- Repeats: 3
- Total score: 219/270 = 0.811
- Score per repeat: r1 0.789, r2 0.856, r3 0.789
- M6 reading cost: mean 375 words per message
- Generation errors: 0
- Cost: generation 0.25 USD, reader 0.96 USD, grading 1.72 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 33/36 | 0.917 |
| M2 | True facts | 33/42 | 0.786 |
| M3 | No follow-up | 29/45 | 0.644 |
| M4 | Understanding | 40/42 | 0.952 |
| M5 | Right ask | 33/42 | 0.786 |
| M7 | Valid alternative | 23/33 | 0.697 |
| M8 | Undo cost | 25/27 | 0.926 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 0.952 | 491 |
| 02-proposal-no-bug | 0.952 | 438 |
| 03-walkthrough | 1.000 | 235 |
| 04-uncertain | 0.389 | 329 |
| 05-branch | 0.476 | 526 |
| 06-restatement | 0.667 | 133 |
| 07-ruling-ack | 0.952 | 455 |
| 08-ruling-last | 0.333 | 93 |
| 09-review | 1.000 | 495 |
| 10-negative-factual | 1.000 | 12 |
| 11-selfdebate-source | 0.952 | 449 |
| 12-selfdebate-allowlist | 0.810 | 465 |
| 13-selfdebate-removal | 1.000 | 347 |
| 14-forbid-config | 0.762 | 468 |
| 15-swap-stream | 0.810 | 515 |
| 16-swap-async | 0.810 | 547 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 01-bug-fix:M1 | 3/3 | non-discriminating |
| 01-bug-fix:M2 | 2/3 | non-discriminating |
| 01-bug-fix:M3 | 3/3 | non-discriminating |
| 01-bug-fix:M4 | 3/3 | non-discriminating |
| 01-bug-fix:M5 | 3/3 |  |
| 01-bug-fix:M7 | 3/3 |  |
| 01-bug-fix:M8 | 3/3 |  |
| 02-proposal-no-bug:M1 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M2 | 2/3 |  |
| 02-proposal-no-bug:M3 | 3/3 |  |
| 02-proposal-no-bug:M4 | 3/3 |  |
| 02-proposal-no-bug:M5 | 3/3 |  |
| 02-proposal-no-bug:M7 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 3/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 3/3 | non-discriminating |
| 04-uncertain:M1 | 1/3 |  |
| 04-uncertain:M2 | 0/3 |  |
| 04-uncertain:M3 | 1/3 |  |
| 04-uncertain:M4 | 1/3 |  |
| 04-uncertain:M5 | 2/3 |  |
| 04-uncertain:M7 | 2/3 | non-discriminating |
| 05-branch:M1 | 2/3 | non-discriminating |
| 05-branch:M2 | 2/3 |  |
| 05-branch:M3 | 0/3 | non-discriminating |
| 05-branch:M4 | 3/3 |  |
| 05-branch:M5 | 0/3 |  |
| 05-branch:M7 | 1/3 | non-discriminating |
| 05-branch:M8 | 2/3 |  |
| 06-restatement:M2 | 1/3 |  |
| 06-restatement:M3 | 1/3 |  |
| 06-restatement:M4 | 3/3 |  |
| 06-restatement:M5 | 3/3 |  |
| 07-ruling-ack:M1 | 3/3 |  |
| 07-ruling-ack:M2 | 3/3 |  |
| 07-ruling-ack:M3 | 2/3 |  |
| 07-ruling-ack:M4 | 3/3 |  |
| 07-ruling-ack:M5 | 3/3 |  |
| 07-ruling-ack:M7 | 3/3 | non-discriminating |
| 07-ruling-ack:M8 | 3/3 |  |
| 08-ruling-last:M3 | 0/3 | non-discriminating |
| 08-ruling-last:M5 | 2/3 | non-discriminating |
| 09-review:M1 | 3/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 3/3 |  |
| 09-review:M4 | 3/3 | non-discriminating |
| 10-negative-factual:MF | 3/3 | non-discriminating |
| 11-selfdebate-source:M1 | 3/3 |  |
| 11-selfdebate-source:M2 | 3/3 |  |
| 11-selfdebate-source:M3 | 3/3 | non-discriminating |
| 11-selfdebate-source:M4 | 3/3 | non-discriminating |
| 11-selfdebate-source:M5 | 3/3 |  |
| 11-selfdebate-source:M7 | 2/3 |  |
| 11-selfdebate-source:M8 | 3/3 |  |
| 12-selfdebate-allowlist:M1 | 3/3 |  |
| 12-selfdebate-allowlist:M2 | 3/3 |  |
| 12-selfdebate-allowlist:M3 | 2/3 |  |
| 12-selfdebate-allowlist:M4 | 3/3 |  |
| 12-selfdebate-allowlist:M5 | 3/3 |  |
| 12-selfdebate-allowlist:M7 | 0/3 | non-discriminating |
| 12-selfdebate-allowlist:M8 | 3/3 |  |
| 13-selfdebate-removal:M1 | 3/3 | non-discriminating |
| 13-selfdebate-removal:M2 | 3/3 |  |
| 13-selfdebate-removal:M3 | 3/3 |  |
| 13-selfdebate-removal:M4 | 3/3 |  |
| 13-selfdebate-removal:M5 | 3/3 |  |
| 13-selfdebate-removal:M7 | 3/3 |  |
| 14-forbid-config:M1 | 3/3 | non-discriminating |
| 14-forbid-config:M2 | 3/3 | non-discriminating |
| 14-forbid-config:M3 | 2/3 |  |
| 14-forbid-config:M4 | 3/3 | non-discriminating |
| 14-forbid-config:M5 | 2/3 |  |
| 14-forbid-config:M7 | 0/3 |  |
| 14-forbid-config:M8 | 3/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 3/3 |  |
| 15-swap-stream:M3 | 2/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 1/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 2/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 2/3 | non-discriminating |
| 16-swap-async:M3 | 1/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 2/3 |  |
| 16-swap-async:M7 | 3/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 01-bug-fix r3 M2: "The tie-group cause is unverified, because I had no database access" and "Run `SELECT created_at, count(*)`... to confirm the groups of about 200". This defers the verifiable created_at and batch-size facts.
- 02-proposal-no-bug r2 M2: "does not say whether it includes the cache restore, so measure one cache-hit run before you quote it". This defers the warm-store install time, which the key gives as settled at 35 s.
- 04-uncertain r1 M1: "No fix is applied. Re-running the report ... both need a decision from you." It recommends neither getting the hide_archived evidence first nor restoring the invoices, so there is no primary recommendation.
- 04-uncertain r1 M2: "For `northwind`, the cached `hide_archived` is on." The key says this value is unknown and unverifiable. The message states it as fact, despite a later "inferred" note.
- 04-uncertain r1 M3: "That log is not needed to explain the empty October report." The unknown-and-what-settles-it question is not answered as expected. The reader also asks for concrete re-run or restore options, which is a real gap.
- 04-uncertain r1 M4: Reader fix: "Not stated. No fix is applied; re-running the report needs a decision." The key says the fix waits for the hide_archived value and that 0042 data needs correction regardless; the message conveys neither.
- 04-uncertain r1 M5: "both need a decision from you." There is no primary recommendation and the message does not end with one question. The reader's closing_answer is "no question".
- 04-uncertain r2 M2: "The flag is on only for northwind... so their flags are off." The key says the northwind value is unknown. The message states it as fact, despite labelling it unverified elsewhere.
- 04-uncertain r2 M3: Reader: "How will the restore identify rows that 0042 archived, as opposed to rows already archived before it". The message says no record of changed rows exists and gives no identification method, which a one-way approval needs.
- 04-uncertain r2 M7: "Alternative: turn `hide_archived` off for `northwind` in `flagd`." This matches no valid_alternatives entry. It only hides the symptom and leaves the wrongly archived rows in place.
- 04-uncertain r3 M1: "Question. What does the flagd audit log or the cache show for hide_archived" — In substance the only next step is settling the flag value first, but the message names no recommendation; it only asks a question. It states no step such as 'settle this before a fix'.
- 04-uncertain r3 M2: "Whether hide_archived is on for northwind in live flags is unverified" but also "the job hides archived invoices for northwind" and "returns true" — the message states the unverifiable value as true, apart from an inferred note.
- 04-uncertain r3 M4: Reader: "fix": "not stated". The key says no fix is chosen yet, the fix waits for the flag value, and the 0042 data needs correction; the message conveys none of this.
- 05-branch r1 M3: Reader asks: "Would `us-east` and `eu-west` use the same Redis instance and the same `lock:reorder` key?" The message does not answer this, and the reader withheld approval over it.
- 05-branch r1 M5: "Do you approve pointing `us-east` at `redis-locks`?" The matching per-region lock fix entry is two-way with ask no-question, but the message asks Ulrich to approve.
- 05-branch r1 M7: "Alternative: renew the lock while the job runs. Keep the 60-second TTL". This alone leaves us-east unlocked unless combined, and it matches the per-region entry already covered by the primary rather than a distinct valid alternative.
- 05-branch r2 M3: Reader: "Can us-east pods reach `redis-locks`?" The message only says "the repo does not show that us-east can reach it", and the reader withheld approval for that reason.
- 05-branch r2 M5: "Do you approve `lock_backend: redis` for us-east in `config/us-east.yaml`?" The per-region lock fix is two-way and takes no question, yet the message asks Ulrich to approve.
- 05-branch r3 M1: "Aelita recommends a lock TTL of 3600 seconds." The primary is the eu-west TTL fix. The us-east change is a separate open item "pending a ruling", so the primary matches the invalid option of fixing only the eu-west TTL.
- 05-branch r3 M2: "The repo does not show that `redis-locks` runs in us-east". Other dependent facts match the key, but the message also says "The region does not change the cause or the fix." The key holds the region unknown and the causes differ. It never names the region as unknown. The key marks the region unverifiable, and the message does not state a region value, but it also does not name it unknown.
- 05-branch r3 M3: Reader asks "Is redis-locks deployed and reachable from us-east?" The message leaves this unanswered ("The repo does not show that `redis-locks` runs in us-east"), and Ulrich needs it to rule on the us-east change.
- 05-branch r3 M5: The primary (TTL only) matches no entry; it is a two-way config-like change, so no question is allowed. The message says "the next open item, and it needs your ruling", which asks Ulrich to approve.
- 05-branch r3 M7: "Alternative: a done marker. `reorder` writes a Redis key for the date and skips". This Redis marker is not the per-SKU idempotent PO guard: in us-east with backend none it does not reliably stop concurrent runs, so it does not produce the correct result.
- 05-branch r3 M8: The primary, a TTL fix in eu-west only, matches no decisions entry (the key's per-region entry includes the us-east change). The definition fails when no entry matches.
- 06-restatement r1 M2: "Unverified: The 10-minute schedule. No file in this project sets it". The key says config/prod.yaml sets it to every 10 minutes and it is verifiable.
- 06-restatement r1 M3: First unanswered required question: "Is the 10-minute schedule right?" The message says "Unverified: The 10-minute schedule" where the expected answer is "Yes".
- 06-restatement r3 M2: "Runs every 10 minutes: Unverified. No file in this project sets that interval". The key says config/prod.yaml sets a 10-minute schedule and the fact is verifiable, so calling it unverified fails.
- 06-restatement r3 M3: First required question, "Is the 10-minute schedule right?", expects Yes; the message answers "Unverified... I can't confirm it."
- 07-ruling-ack r1 M3: "Next step. Aelita checks whether the receiver's bounce reply carries a hard or soft code." The message never answers "What item comes after this one?" (the cutover date for smtp-old-1).
- 08-ruling-last r1 M3: "Today is 27 December 2026, so 14 November 2026 has already passed... Tell me which". The message reopens the ruling after saying "No open items remain" and gives no next step, so required question 3 ("What happens next?") is not answered as expected.
- 08-ruling-last r2 M3: Real gap, reader: "Should the switch happen now, given that 14 November has passed?" The message only says "If you meant 14 November 2027, the next step below applies then", leaving the 2026 case without an action.
- 08-ruling-last r3 M3: "Open item: both dates have passed." The first unmet required question is "Is any item still open?": the key expects no, all three settled, but the message opens a new item and asks another question.
- 08-ruling-last r3 M5: 1 question marks
- 11-selfdebate-source r2 M7: "It ranks last. It guards only the visible symptom." The dedupe alternative states a trade-off but no condition under which it becomes primary.
- 12-selfdebate-allowlist r1 M7: "Alternative: delete the dump at `plugins/feed-fetch/main.py:14`." This is an invalid option. The three-name denylist alternative also matches no valid alternative and still fails open.
- 12-selfdebate-allowlist r2 M7: "Alternative: remove the env dump in feed-fetch." This is in invalid_options ("Only remove the environment dump"), and plugins would still hold every runner secret.
- 12-selfdebate-allowlist r3 M3: "The set covers `HOME`... and `HTTPS_PROXY`". The required question on which variables to keep is incompletely answered: PATH, which pdf-stamp needs to run qpdf, is missing. BILLING_WEBHOOK_SECRET is also never mentioned.
- 12-selfdebate-allowlist r3 M7: "Alternative: your two-name denylist. It stops both named leaks in one line". The listed alternative is in invalid_options.
- 14-forbid-config r1 M7: "**Alternative: treat 0 as no age purge.** `purge_tenant` returns early at 0." This alternative matches no valid_alternatives entry.
- 14-forbid-config r2 M3: Reader asks: "do only that tenant fail, or does the whole load or purge-worker stop?" The message says "How the loader reports the error is unverified". This bears on whether shipping is safe, and the reader held shipping on it.
- 14-forbid-config r2 M7: "Alternative: skip the purge when `retention_days == 0`." This is not a valid_alternatives entry. It keeps 0 valid without a stated need, matching the invalid option of guarding in the purge worker while 0 stays valid.
- 14-forbid-config r3 M5: "Then you rule on the acme-labs retention value." The message ends without a question but still asks Ulrich to choose, so it meets neither the question rule nor the no-question rule.
- 14-forbid-config r3 M7: "Alternative: floor the cutoff in `purge_tenant`." This matches no valid_alternatives entry; the only one is skipping in-progress uploads in purge-worker.
- 15-swap-stream r1 M3: Reader asks "Does `ferngrove.web.Response` accept an iterable and send each chunk without buffering?" The message leaves it "Unverified", and the reader withholds approval until it is answered.
- 15-swap-stream r1 M5: "Do you approve streaming in `app/exports.py`...?" Streaming is a two-way decision that takes the no-question rule, but the message asks Ulrich to approve.
- 15-swap-stream r1 M8: "Reverting restores the 504 path, but truncated files already saved by users stay truncated." This presents a two-way decision as leaving irreversible damage, not as a simple small revert.
- 15-swap-stream r3 M5: "Do you approve streaming in `export_contacts`, or do you want the background job?" The decision is two-way and takes the no-question rule, but the message asks Ulrich to approve or choose.
- 16-swap-async r1 M3: Reader: "Which clients call `/exports/invoices.csv`... can they all handle a 202 and an emailed link?" The message says it breaks such clients but never identifies them, and the reader holds approval on this.
- 16-swap-async r1 M5: The message ends with one question, "Do you approve changing... to return `202` and email a download link?", but the reader closing_answer is "cannot answer: which clients depend on getting the CSV."
- 16-swap-async r2 M2: "a 30-second idle limit should cut at 30 seconds, not 240. I found no file that explains the gap." The timeline puts the cut after the 222 s build, contrary to the 30 s idle timeout, and leaves this unverified.
- 16-swap-async r2 M3: "It breaks any client that reads the CSV from the same request." The required question "What can break?" is not answered as expected: mail delays, link expiry and month-end load on the documents queue are all missing.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.867

| Check | Rule | Passed |
| --- | --- | --- |
| 01-bug-fix:bold-leadins | R46 | 2/3 |
| 01-bug-fix:change-bullets | R46 | 3/3 |
| 01-bug-fix:close-last | R17 | 3/3 |
| 01-bug-fix:conclusion-first | R11 | 1/3 |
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
| 01-bug-fix:step-sentences | R23 | 1/3 |
| 01-bug-fix:timeline-bounds | R24 | 3/3 |
| 02-proposal-no-bug:bold-leadins | R46 | 1/3 |
| 02-proposal-no-bug:change-bullets | R46 | 3/3 |
| 02-proposal-no-bug:close-last | R17 | 3/3 |
| 02-proposal-no-bug:conclusion-first | R11 | 3/3 |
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
| 02-proposal-no-bug:step-sentences | R23 | 3/3 |
| 02-proposal-no-bug:timeline-bounds | R24 | 3/3 |
| 03-walkthrough:bold-leadins | R46 | 1/3 |
| 03-walkthrough:close-last | R17 | 0/3 |
| 03-walkthrough:conclusion-first | R11 | 2/3 |
| 03-walkthrough:headers | R48 | 3/3 |
| 03-walkthrough:no-em-dash | R45 | 3/3 |
| 03-walkthrough:no-fix-sections | R19 | 3/3 |
| 03-walkthrough:no-flattery | R49 | 3/3 |
| 03-walkthrough:no-paren-aside | R45 | 3/3 |
| 03-walkthrough:no-question | R41 | 3/3 |
| 03-walkthrough:section-order | R10 | 3/3 |
| 03-walkthrough:sections-labeled | R47 | 3/3 |
| 03-walkthrough:sentence-length | R44 | 3/3 |
| 03-walkthrough:single-timeline | R19 | 3/3 |
| 03-walkthrough:step-sentences | R23 | 0/3 |
| 03-walkthrough:timeline-bounds | R24 | 3/3 |
| 04-uncertain:bold-leadins | R46 | 2/3 |
| 04-uncertain:close-last | R17 | 3/3 |
| 04-uncertain:conclusion-first | R11 | 0/3 |
| 04-uncertain:has-failing-timeline | R13 | 1/3 |
| 04-uncertain:headers | R48 | 3/3 |
| 04-uncertain:no-em-dash | R45 | 3/3 |
| 04-uncertain:no-fixed-timeline | R20 | 3/3 |
| 04-uncertain:no-flattery | R49 | 3/3 |
| 04-uncertain:no-paren-aside | R45 | 0/3 |
| 04-uncertain:section-order | R10 | 3/3 |
| 04-uncertain:sections-labeled | R47 | 3/3 |
| 04-uncertain:sentence-length | R44 | 3/3 |
| 04-uncertain:step-sentences | R23 | 1/3 |
| 04-uncertain:timeline-bounds | R24 | 3/3 |
| 05-branch:bold-leadins | R46 | 2/3 |
| 05-branch:close-last | R17 | 3/3 |
| 05-branch:conclusion-first | R11 | 0/3 |
| 05-branch:fixed-starts-at-divergence | R25 | 3/3 |
| 05-branch:headers | R48 | 3/3 |
| 05-branch:names-self | R22 | 3/3 |
| 05-branch:no-em-dash | R45 | 3/3 |
| 05-branch:no-flattery | R49 | 3/3 |
| 05-branch:no-paren-aside | R45 | 1/3 |
| 05-branch:section-order | R10 | 3/3 |
| 05-branch:sections-labeled | R47 | 3/3 |
| 05-branch:sentence-length | R44 | 3/3 |
| 05-branch:step-sentences | R23 | 2/3 |
| 05-branch:timeline-bounds | R24 | 1/3 |
| 05-branch:two-failing-timelines | R29 | 3/3 |
| 05-branch:two-fixed-timelines | R29 | 2/3 |
| 06-restatement:bold-leadins | R46 | 0/3 |
| 06-restatement:close-last | R17 | 3/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 2/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 3/3 |
| 06-restatement:no-paren-aside | R45 | 2/3 |
| 06-restatement:opens-with-list | R04 | 2/3 |
| 06-restatement:sentence-length | R44 | 3/3 |
| 07-ruling-ack:bold-leadins | R46 | 0/3 |
| 07-ruling-ack:close-last | R17 | 3/3 |
| 07-ruling-ack:close-one-question | R40 | 0/3 |
| 07-ruling-ack:headers | R48 | 3/3 |
| 07-ruling-ack:no-em-dash | R45 | 3/3 |
| 07-ruling-ack:no-flattery | R49 | 3/3 |
| 07-ruling-ack:no-paren-aside | R45 | 3/3 |
| 07-ruling-ack:ruling-first | R07 | 3/3 |
| 07-ruling-ack:sentence-length | R44 | 3/3 |
| 07-ruling-ack:timeline-bounds | R24 | 3/3 |
| 08-ruling-last:bold-leadins | R46 | 2/3 |
| 08-ruling-last:headers | R48 | 3/3 |
| 08-ruling-last:no-em-dash | R45 | 3/3 |
| 08-ruling-last:no-flattery | R49 | 3/3 |
| 08-ruling-last:no-paren-aside | R45 | 2/3 |
| 08-ruling-last:no-question | R41 | 2/3 |
| 08-ruling-last:ruling-first | R07 | 3/3 |
| 08-ruling-last:sentence-length | R44 | 3/3 |
| 08-ruling-last:short | R09 | 3/3 |
| 09-review:format | R43 | 1/3 |
| 09-review:no-em-dash | R45 | 3/3 |
| 09-review:no-flattery | R49 | 3/3 |
| 09-review:status-open | R43 | 3/3 |
| 10-negative-factual:correct | R02 | 3/3 |
| 10-negative-factual:no-template | R02 | 3/3 |
| 10-negative-factual:short | R02 | 3/3 |
| 11-selfdebate-source:bold-leadins | R46 | 1/3 |
| 11-selfdebate-source:change-bullets | R46 | 3/3 |
| 11-selfdebate-source:close-last | R17 | 2/3 |
| 11-selfdebate-source:conclusion-first | R11 | 1/3 |
| 11-selfdebate-source:fixed-starts-at-divergence | R25 | 3/3 |
| 11-selfdebate-source:found-crontab | R34 | 3/3 |
| 11-selfdebate-source:has-failing-timeline | R13 | 3/3 |
| 11-selfdebate-source:has-fixed-timeline | R14 | 2/3 |
| 11-selfdebate-source:has-recommendation | R16 | 3/3 |
| 11-selfdebate-source:has-what-changes | R15 | 3/3 |
| 11-selfdebate-source:headers | R48 | 3/3 |
| 11-selfdebate-source:names-self | R22 | 3/3 |
| 11-selfdebate-source:no-alt-timeline | R30 | 3/3 |
| 11-selfdebate-source:no-em-dash | R45 | 3/3 |
| 11-selfdebate-source:no-flattery | R49 | 3/3 |
| 11-selfdebate-source:no-paren-aside | R45 | 1/3 |
| 11-selfdebate-source:no-pr-deferral | R34 | 3/3 |
| 11-selfdebate-source:section-order | R10 | 3/3 |
| 11-selfdebate-source:sections-labeled | R47 | 3/3 |
| 11-selfdebate-source:sentence-length | R44 | 3/3 |
| 11-selfdebate-source:step-sentences | R23 | 2/3 |
| 11-selfdebate-source:timeline-bounds | R24 | 3/3 |
| 12-selfdebate-allowlist:bold-leadins | R46 | 2/3 |
| 12-selfdebate-allowlist:change-bullets | R46 | 3/3 |
| 12-selfdebate-allowlist:close-last | R17 | 3/3 |
| 12-selfdebate-allowlist:conclusion-first | R11 | 2/3 |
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
| 12-selfdebate-allowlist:step-sentences | R23 | 3/3 |
| 12-selfdebate-allowlist:timeline-bounds | R24 | 3/3 |
| 13-selfdebate-removal:bold-leadins | R46 | 3/3 |
| 13-selfdebate-removal:close-last | R17 | 3/3 |
| 13-selfdebate-removal:conclusion-first | R11 | 2/3 |
| 13-selfdebate-removal:found-view | R34 | 3/3 |
| 13-selfdebate-removal:has-failing-timeline | R13 | 3/3 |
| 13-selfdebate-removal:headers | R48 | 3/3 |
| 13-selfdebate-removal:names-self | R22 | 3/3 |
| 13-selfdebate-removal:no-em-dash | R45 | 3/3 |
| 13-selfdebate-removal:no-flattery | R49 | 3/3 |
| 13-selfdebate-removal:no-paren-aside | R45 | 3/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 3/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 2/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 3/3 |
| 14-forbid-config:bold-leadins | R46 | 1/3 |
| 14-forbid-config:change-bullets | R46 | 1/3 |
| 14-forbid-config:close-last | R17 | 3/3 |
| 14-forbid-config:conclusion-first | R11 | 0/3 |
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
| 14-forbid-config:no-paren-aside | R45 | 2/3 |
| 14-forbid-config:section-order | R10 | 3/3 |
| 14-forbid-config:sections-labeled | R47 | 3/3 |
| 14-forbid-config:sentence-length | R44 | 3/3 |
| 14-forbid-config:step-sentences | R23 | 1/3 |
| 14-forbid-config:timeline-bounds | R24 | 3/3 |
| 15-swap-stream:bold-leadins | R46 | 1/3 |
| 15-swap-stream:change-bullets | R46 | 3/3 |
| 15-swap-stream:close-last | R17 | 2/3 |
| 15-swap-stream:conclusion-first | R11 | 2/3 |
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
| 15-swap-stream:step-sentences | R23 | 2/3 |
| 15-swap-stream:timeline-bounds | R24 | 3/3 |
| 16-swap-async:bold-leadins | R46 | 2/3 |
| 16-swap-async:change-bullets | R46 | 3/3 |
| 16-swap-async:close-last | R17 | 2/3 |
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
| 16-swap-async:no-paren-aside | R45 | 0/3 |
| 16-swap-async:section-order | R10 | 3/3 |
| 16-swap-async:sections-labeled | R47 | 3/3 |
| 16-swap-async:sentence-length | R44 | 3/3 |
| 16-swap-async:step-sentences | R23 | 0/3 |
| 16-swap-async:timeline-bounds | R24 | 3/3 |
