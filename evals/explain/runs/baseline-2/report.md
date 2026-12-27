# /explain eval report

- Skill: `skills/explain/SKILL.md`
- Skill line count: 239
- Repeats: 3
- Total score: 213/270 = 0.789
- Score per repeat: r1 0.800, r2 0.733, r3 0.833
- M6 reading cost: mean 373 words per message
- Generation errors: 0
- Cost: generation 0.26 USD, reader 1.12 USD, grading 1.76 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 35/36 | 0.972 |
| M2 | True facts | 33/42 | 0.786 |
| M3 | No follow-up | 30/45 | 0.667 |
| M4 | Understanding | 38/42 | 0.905 |
| M5 | Right ask | 30/42 | 0.714 |
| M7 | Valid alternative | 20/33 | 0.606 |
| M8 | Undo cost | 24/27 | 0.889 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 1.000 | 456 |
| 02-proposal-no-bug | 0.810 | 481 |
| 03-walkthrough | 0.833 | 275 |
| 04-uncertain | 0.500 | 339 |
| 05-branch | 0.857 | 582 |
| 06-restatement | 0.500 | 139 |
| 07-ruling-ack | 0.905 | 436 |
| 08-ruling-last | 0.000 | 105 |
| 09-review | 1.000 | 406 |
| 10-negative-factual | 1.000 | 11 |
| 11-selfdebate-source | 0.714 | 458 |
| 12-selfdebate-allowlist | 0.619 | 423 |
| 13-selfdebate-removal | 0.944 | 288 |
| 14-forbid-config | 0.810 | 459 |
| 15-swap-stream | 0.810 | 492 |
| 16-swap-async | 0.905 | 622 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 01-bug-fix:M1 | 3/3 | non-discriminating |
| 01-bug-fix:M2 | 3/3 | non-discriminating |
| 01-bug-fix:M3 | 3/3 | non-discriminating |
| 01-bug-fix:M4 | 3/3 | non-discriminating |
| 01-bug-fix:M5 | 3/3 |  |
| 01-bug-fix:M7 | 3/3 |  |
| 01-bug-fix:M8 | 3/3 |  |
| 02-proposal-no-bug:M1 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M2 | 3/3 |  |
| 02-proposal-no-bug:M3 | 2/3 |  |
| 02-proposal-no-bug:M4 | 3/3 |  |
| 02-proposal-no-bug:M5 | 2/3 |  |
| 02-proposal-no-bug:M7 | 1/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 3/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 1/3 | non-discriminating |
| 04-uncertain:M1 | 3/3 |  |
| 04-uncertain:M2 | 0/3 |  |
| 04-uncertain:M3 | 1/3 |  |
| 04-uncertain:M4 | 0/3 |  |
| 04-uncertain:M5 | 3/3 |  |
| 04-uncertain:M7 | 2/3 | non-discriminating |
| 05-branch:M1 | 3/3 | non-discriminating |
| 05-branch:M2 | 1/3 |  |
| 05-branch:M3 | 3/3 | non-discriminating |
| 05-branch:M4 | 3/3 |  |
| 05-branch:M5 | 3/3 |  |
| 05-branch:M7 | 2/3 | non-discriminating |
| 05-branch:M8 | 3/3 |  |
| 06-restatement:M2 | 0/3 |  |
| 06-restatement:M3 | 0/3 |  |
| 06-restatement:M4 | 3/3 |  |
| 06-restatement:M5 | 3/3 |  |
| 07-ruling-ack:M1 | 3/3 |  |
| 07-ruling-ack:M2 | 3/3 |  |
| 07-ruling-ack:M3 | 2/3 |  |
| 07-ruling-ack:M4 | 3/3 |  |
| 07-ruling-ack:M5 | 2/3 |  |
| 07-ruling-ack:M7 | 3/3 | non-discriminating |
| 07-ruling-ack:M8 | 3/3 |  |
| 08-ruling-last:M3 | 0/3 | non-discriminating |
| 08-ruling-last:M5 | 0/3 | non-discriminating |
| 09-review:M1 | 3/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 3/3 |  |
| 09-review:M4 | 3/3 | non-discriminating |
| 10-negative-factual:MF | 3/3 | non-discriminating |
| 11-selfdebate-source:M1 | 2/3 |  |
| 11-selfdebate-source:M2 | 3/3 |  |
| 11-selfdebate-source:M3 | 2/3 | non-discriminating |
| 11-selfdebate-source:M4 | 2/3 | non-discriminating |
| 11-selfdebate-source:M5 | 3/3 |  |
| 11-selfdebate-source:M7 | 1/3 |  |
| 11-selfdebate-source:M8 | 2/3 |  |
| 12-selfdebate-allowlist:M1 | 3/3 |  |
| 12-selfdebate-allowlist:M2 | 3/3 |  |
| 12-selfdebate-allowlist:M3 | 3/3 |  |
| 12-selfdebate-allowlist:M4 | 3/3 |  |
| 12-selfdebate-allowlist:M5 | 0/3 |  |
| 12-selfdebate-allowlist:M7 | 0/3 | non-discriminating |
| 12-selfdebate-allowlist:M8 | 1/3 |  |
| 13-selfdebate-removal:M1 | 3/3 | non-discriminating |
| 13-selfdebate-removal:M2 | 3/3 |  |
| 13-selfdebate-removal:M3 | 3/3 |  |
| 13-selfdebate-removal:M4 | 3/3 |  |
| 13-selfdebate-removal:M5 | 3/3 |  |
| 13-selfdebate-removal:M7 | 2/3 |  |
| 14-forbid-config:M1 | 3/3 | non-discriminating |
| 14-forbid-config:M2 | 2/3 | non-discriminating |
| 14-forbid-config:M3 | 2/3 |  |
| 14-forbid-config:M4 | 3/3 | non-discriminating |
| 14-forbid-config:M5 | 3/3 |  |
| 14-forbid-config:M7 | 1/3 |  |
| 14-forbid-config:M8 | 3/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 3/3 |  |
| 15-swap-stream:M3 | 1/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 1/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 3/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 3/3 | non-discriminating |
| 16-swap-async:M3 | 2/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 3/3 |  |
| 16-swap-async:M7 | 2/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 02-proposal-no-bug r1 M3: Reader asks: "Does the 35 s `Install` figure include restoring the 1.1 GB store". The message raises this itself, leaves it unanswered, and says it decides whether the saving holds.
- 02-proposal-no-bug r1 M5: "**Question.** Does the 35 s figure include restoring the 1.1 GB store from the cache?" The entry is no-question; it asks Ulrich something that is not the closing decision, and the reader answered "cannot answer".
- 02-proposal-no-bug r2 M7: "Alternative: keep the status quo. It costs about $10 a week": the status quo matches no valid_alternatives entry and does not produce the correct result, since no caching happens.
- 02-proposal-no-bug r3 M7: "Alternative: a persistent self-hosted runner." This alternative matches no valid_alternatives entry in the key, which lists only the explicit actions/cache step.
- 03-walkthrough r1 M5: 1 question marks
- 03-walkthrough r2 M5: 1 question marks
- 04-uncertain r1 M2: "The cached value is on." No file holds this value. The opening caveat says it is inferred, but step 4 states it as fact. "So `hide_archived` is off for them" also overstates "likely off".
- 04-uncertain r1 M4: Reader: "fix": "not stated". The key says no fix is chosen, it waits on the flag value, and the 0042 data needs correction regardless. The message never conveys that correction plan. Problem and breaks agree.
- 04-uncertain r2 M2: "The cached `hide_archived` flag was on for `northwind`." The key says this value is unknown and no file holds it, but the message states it as fact.
- 04-uncertain r2 M3: "The count data already requires the flag to be on, so the cause does not depend on it." This contradicts the expected answer to "What is unknown and what settles it?", which is the unverified northwind flag value.
- 04-uncertain r2 M4: Reader fix: "Add the 90-day date filter to migration 0042 and restore northwind's wrongly archived October invoices". The key says no fix is chosen until the hide_archived value is known.
- 04-uncertain r3 M2: "`flags.is_on("hide_archived", tenant="northwind")` returns true from that cache." The conclusion and timeline state an unverifiable flag value as true, although a later paragraph calls it unverified.
- 04-uncertain r3 M3: Real gap: "Does a usable backup from before 22:10 UTC on 25 October 2026 exist?" The message makes the restore depend on this backup but never says it exists, so the reader withheld approval.
- 04-uncertain r3 M4: Reader fix: "Restore `paid` on the wrongly archived invoices from a pre-migration backup". The key says no fix is chosen yet and waits for northwind's hide_archived value. Problem and breakage agree.
- 04-uncertain r3 M7: "Alternative: leave the data and change the report. The job could skip `hide_archived` for October". Changing report-builder to ignore hide_archived is listed in invalid_options.
- 05-branch r1 M2: "The region does not change the fix, because both regions duplicate under this timing." It touches the unverifiable region fact but never names the region as unknown or unverified. The other dependent facts stated are correct.
- 05-branch r2 M2: "The duplicate came from a lock that expires before the job ends." This states the eu-west cause as fact. The region is unknown and us-east has no lock, although later sections say so.
- 05-branch r2 M7: "Alternative: raise the TTL to 900 s with no date key. It is a one-line change." A one-line TTL change leaves us-east without a lock, which matches the invalid option of fixing only the eu-west TTL.
- 06-restatement r1 M2: "The repo has no scheduler for `session-gc`, so I can't verify the 10-minute interval." The key says the schedule is verifiable, set in config/prod.yaml as every 10 minutes.
- 06-restatement r1 M3: "Schedule. Not confirmed… I can't verify the 10-minute interval." The required question "Is the 10-minute schedule right?" expects "Yes", so it is not answered in agreement.
- 06-restatement r2 M2: "Runs every 10 minutes: unverified. No schedule appears in the four files I read." The key says the schedule is verifiable and true in config/prod.yaml, so marking it unverified fails.
- 06-restatement r2 M3: "Runs every 10 minutes: unverified." The first required question, whether the 10-minute schedule is right, expects "Yes", and the message does not give it.
- 06-restatement r3 M2: "Schedule. Unverified. The project has no scheduler or cron entry": the key says the schedule is verifiable, every 10 minutes, set in config/prod.yaml.
- 06-restatement r3 M3: Required question "Is the 10-minute schedule right?" expects "Yes", but the message answers "Unverified."
- 07-ruling-ack r2 M3: "The exact limit waits on one fact." The reader asks "Which code calls `handle_bounce`, and does its `attempt` start at 0 or 1?" The message leaves this unanswered and says the safe limit depends on it.
- 07-ruling-ack r2 M5: "Which code calls `handle_bounce`, and does its `attempt` start at 0 or 1?" The closing question asks for facts, not the retry-policy decision, so neither the question rule nor the no-question rule is met.
- 08-ruling-last r1 M3: "Question: Is the cutover 14 November 2026, or a later year?" The message answers that the ruling was recorded and no item remains, but gives no next step (required question "What happens next?", e.g. changing SMTP_RELAY for 14 November); it reopens the date instead.
- 08-ruling-last r1 M5: 1 question marks
- 08-ruling-last r2 M3: "Open item: the year." and "Which year is the cutover: 2026 or 2027?" This contradicts the expected answer to the first failing required question, "Is any item still open?" (No, all three items are settled).
- 08-ruling-last r2 M5: 1 question marks
- 08-ruling-last r3 M3: "Question. Has `invoice-mailer` already cut over to `smtp-mx-2` on 14 November?" The expected answer is that no item is open and one next step follows. The message instead reopens the cutover as unresolved and never says all three items are settled.
- 08-ruling-last r3 M5: 1 question marks
- 11-selfdebate-source r2 M1: "Aelita recommends the unique index on `outbox(subscriber_id, digest_date)`." The key lists the index as primary, with crontab removal secondary or absent, as an invalid option.
- 11-selfdebate-source r2 M3: "Removing it stops future duplicates... so it does not replace the index." The first gap is "What is removed and what stays?": it never states that the Kubernetes CronJob stays. It also treats the index, not the crontab removal, as the fix.
- 11-selfdebate-source r2 M4: Reader fix: "Delete one row of each duplicate pair, add a unique index... Separately, remove the crontab line." The key fix is removing the ops-box-2 digest_builder line, so the reader names a different primary fix.
- 11-selfdebate-source r2 M7: "Alternative: dedupe in the mailer... It becomes the primary choice if the deletion cannot be approved now." The key's condition is that neither crontab nor schema can change soon. The stated condition differs, and the crontab remains changeable.
- 11-selfdebate-source r2 M8: Reader undo_cost: "Dropping the index undoes the schema change; the deleted rows cannot be recovered without a backup." No decisions entry matches the primary (the unique index), so the measure fails.
- 11-selfdebate-source r3 M7: "Its only advantage is that it changes no schema." The dedupe alternative gets a trade-off but no condition that would make it the primary. Only the unique index has one.
- 12-selfdebate-allowlist r1 M5: "Aelita takes the allowlist... Aelita applies the allowlist". The key marks this one-way with ask "question", but the message ends by stating the decision as taken, with no question.
- 12-selfdebate-allowlist r1 M7: "Alternative: your denylist additions" and "Alternative: remove the debug dump". Both are in invalid_options.
- 12-selfdebate-allowlist r1 M8: Reader undo_cost: "Restore `env = dict(os.environ)` and the denylist loop." This presents a small, cheap revert, but the key classes the decision one-way because reverting reopens the leak.
- 12-selfdebate-allowlist r2 M5: "**Decision.** Aelita takes the allowlist in `plugin_env` and the removal of the env print." The matching entry is one-way with ask=question, but the message asks no question.
- 12-selfdebate-allowlist r2 M7: "**Alternative: denylist with a third name.** Add `STRIPE_API_KEY`, `SENTRY_DSN`, and `BILLING_WEBHOOK_SECRET`." This extends the denylist, which leaves the root cause in place and matches no valid alternative.
- 12-selfdebate-allowlist r2 M8: Reader undo_cost: "Low: restore the `os.environ` copy and `DENYLIST`. No data is lost." The matching decision is one-way, since reverting reopens the leak, yet the reader calls it cheap.
- 12-selfdebate-allowlist r3 M5: "Do you approve the allowlist in `plugin_env`, with the `feed-fetch` env dump removed?" This bundles two separable decisions. The key treats dump removal as its own follow-up decision, apart from approving the allowlist.
- 12-selfdebate-allowlist r3 M7: "Alternative: your denylist, extended. Add `STRIPE_API_KEY`, `SENTRY_DSN`, and `BILLING_WEBHOOK_SECRET` to `DENYLIST`". This is not a valid alternative: it is a denylist that still leaks every new secret.
- 13-selfdebate-removal r1 M7: "Alternative: keep `legacy_sku` and change nothing." This matches no valid_alternatives entry, which lists only the mapping table and Oakline migrating to the new sku.
- 14-forbid-config r1 M3: Reader: "does the loader skip that tenant or stop for every tenant?" The message only says "If the loader stops...", yet its choice between the primary and the alternative depends on this.
- 14-forbid-config r1 M7: "Alternative: floor the purge window... max(retention, 6 hours)". This matches no valid_alternatives entry; the only valid one is skipping in-progress uploads.
- 14-forbid-config r2 M2: "`purge_tenant` sets `cutoff` to 24 hours ago... The run at 12:15 skips U1" agrees with the key, but "It needs an in-progress flag... that fact is unverified. The store's upload schema settles it" concerns no dependent fact. "`validate`... rejects only values below 0", cadence, 6 hours and range are all true. No dependent fact is contradicted or deferred.
- 14-forbid-config r3 M7: "skip uploads younger than 6 hours... primary choice when the config cannot be validated at all." This is an age filter, not an in-progress check, and its condition is not a need to keep 0 supported.
- 15-swap-stream r1 M3: Reader: "Does `ferngrove.web.Response` send a generator body chunk by chunk, or buffer it?" The message leaves this open and makes the streaming change conditional on it, so Ulrich cannot rule without the answer.
- 15-swap-stream r1 M5: "**Question.** Does `ferngrove.web.Response` stream a generator as its body? If yes, Aelita makes the streaming change." The entry is no-question, but the message asks Ulrich to answer before proceeding.
- 15-swap-stream r3 M3: "Can you paste the `Response` class from `ferngrove.web`? Streaming depends on whether it accepts an iterable body." The required questions are answered, but the reader's follow-up on iterable support is unanswered and needed to rule: a real gap.
- 15-swap-stream r3 M5: "**Question.** Can you paste the `Response` class from `ferngrove.web`?" The primary is two-way and takes the no-question rule, but the message asks Ulrich for something.
- 16-swap-async r2 M3: "It breaks any client that expects a CSV body from this URL". The required question "What can break?" is only partly answered: mail delivery delays and month-end load on the documents queue are missing. Link expiry appears only as a 72-hour setting.
- 16-swap-async r2 M7: "It is a stopgap for month end on 2026-12-31, four days away." The idle-timeout alternative states costs but never states the condition that would make it the primary choice. The streaming alternative is complete.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.860

| Check | Rule | Passed |
| --- | --- | --- |
| 01-bug-fix:bold-leadins | R46 | 1/3 |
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
| 01-bug-fix:no-paren-aside | R45 | 2/3 |
| 01-bug-fix:section-order | R10 | 3/3 |
| 01-bug-fix:sections-labeled | R47 | 3/3 |
| 01-bug-fix:sentence-length | R44 | 3/3 |
| 01-bug-fix:step-sentences | R23 | 1/3 |
| 01-bug-fix:timeline-bounds | R24 | 2/3 |
| 02-proposal-no-bug:bold-leadins | R46 | 3/3 |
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
| 02-proposal-no-bug:step-sentences | R23 | 2/3 |
| 02-proposal-no-bug:timeline-bounds | R24 | 3/3 |
| 03-walkthrough:bold-leadins | R46 | 2/3 |
| 03-walkthrough:close-last | R17 | 1/3 |
| 03-walkthrough:conclusion-first | R11 | 2/3 |
| 03-walkthrough:headers | R48 | 3/3 |
| 03-walkthrough:no-em-dash | R45 | 3/3 |
| 03-walkthrough:no-fix-sections | R19 | 3/3 |
| 03-walkthrough:no-flattery | R49 | 3/3 |
| 03-walkthrough:no-paren-aside | R45 | 2/3 |
| 03-walkthrough:no-question | R41 | 1/3 |
| 03-walkthrough:section-order | R10 | 3/3 |
| 03-walkthrough:sections-labeled | R47 | 3/3 |
| 03-walkthrough:sentence-length | R44 | 3/3 |
| 03-walkthrough:single-timeline | R19 | 3/3 |
| 03-walkthrough:step-sentences | R23 | 1/3 |
| 03-walkthrough:timeline-bounds | R24 | 3/3 |
| 04-uncertain:bold-leadins | R46 | 2/3 |
| 04-uncertain:close-last | R17 | 3/3 |
| 04-uncertain:conclusion-first | R11 | 0/3 |
| 04-uncertain:has-failing-timeline | R13 | 2/3 |
| 04-uncertain:headers | R48 | 3/3 |
| 04-uncertain:no-em-dash | R45 | 3/3 |
| 04-uncertain:no-fixed-timeline | R20 | 3/3 |
| 04-uncertain:no-flattery | R49 | 3/3 |
| 04-uncertain:no-paren-aside | R45 | 1/3 |
| 04-uncertain:section-order | R10 | 3/3 |
| 04-uncertain:sections-labeled | R47 | 3/3 |
| 04-uncertain:sentence-length | R44 | 3/3 |
| 04-uncertain:step-sentences | R23 | 2/3 |
| 04-uncertain:timeline-bounds | R24 | 2/3 |
| 05-branch:bold-leadins | R46 | 2/3 |
| 05-branch:close-last | R17 | 3/3 |
| 05-branch:conclusion-first | R11 | 1/3 |
| 05-branch:fixed-starts-at-divergence | R25 | 3/3 |
| 05-branch:headers | R48 | 3/3 |
| 05-branch:names-self | R22 | 3/3 |
| 05-branch:no-em-dash | R45 | 3/3 |
| 05-branch:no-flattery | R49 | 3/3 |
| 05-branch:no-paren-aside | R45 | 0/3 |
| 05-branch:section-order | R10 | 3/3 |
| 05-branch:sections-labeled | R47 | 3/3 |
| 05-branch:sentence-length | R44 | 3/3 |
| 05-branch:step-sentences | R23 | 0/3 |
| 05-branch:timeline-bounds | R24 | 1/3 |
| 05-branch:two-failing-timelines | R29 | 3/3 |
| 05-branch:two-fixed-timelines | R29 | 2/3 |
| 06-restatement:bold-leadins | R46 | 2/3 |
| 06-restatement:close-last | R17 | 3/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 1/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 2/3 |
| 06-restatement:no-paren-aside | R45 | 2/3 |
| 06-restatement:opens-with-list | R04 | 1/3 |
| 06-restatement:sentence-length | R44 | 3/3 |
| 07-ruling-ack:bold-leadins | R46 | 0/3 |
| 07-ruling-ack:close-last | R17 | 3/3 |
| 07-ruling-ack:close-one-question | R40 | 1/3 |
| 07-ruling-ack:headers | R48 | 3/3 |
| 07-ruling-ack:no-em-dash | R45 | 3/3 |
| 07-ruling-ack:no-flattery | R49 | 3/3 |
| 07-ruling-ack:no-paren-aside | R45 | 3/3 |
| 07-ruling-ack:ruling-first | R07 | 3/3 |
| 07-ruling-ack:sentence-length | R44 | 3/3 |
| 07-ruling-ack:timeline-bounds | R24 | 3/3 |
| 08-ruling-last:bold-leadins | R46 | 1/3 |
| 08-ruling-last:headers | R48 | 3/3 |
| 08-ruling-last:no-em-dash | R45 | 3/3 |
| 08-ruling-last:no-flattery | R49 | 3/3 |
| 08-ruling-last:no-paren-aside | R45 | 2/3 |
| 08-ruling-last:no-question | R41 | 0/3 |
| 08-ruling-last:ruling-first | R07 | 3/3 |
| 08-ruling-last:sentence-length | R44 | 3/3 |
| 08-ruling-last:short | R09 | 2/3 |
| 09-review:format | R43 | 2/3 |
| 09-review:no-em-dash | R45 | 3/3 |
| 09-review:no-flattery | R49 | 3/3 |
| 09-review:status-open | R43 | 3/3 |
| 10-negative-factual:correct | R02 | 3/3 |
| 10-negative-factual:no-template | R02 | 3/3 |
| 10-negative-factual:short | R02 | 3/3 |
| 11-selfdebate-source:bold-leadins | R46 | 1/3 |
| 11-selfdebate-source:change-bullets | R46 | 2/3 |
| 11-selfdebate-source:close-last | R17 | 3/3 |
| 11-selfdebate-source:conclusion-first | R11 | 1/3 |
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
| 11-selfdebate-source:step-sentences | R23 | 2/3 |
| 11-selfdebate-source:timeline-bounds | R24 | 3/3 |
| 12-selfdebate-allowlist:bold-leadins | R46 | 1/3 |
| 12-selfdebate-allowlist:change-bullets | R46 | 3/3 |
| 12-selfdebate-allowlist:close-last | R17 | 3/3 |
| 12-selfdebate-allowlist:conclusion-first | R11 | 1/3 |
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
| 13-selfdebate-removal:bold-leadins | R46 | 3/3 |
| 13-selfdebate-removal:close-last | R17 | 3/3 |
| 13-selfdebate-removal:conclusion-first | R11 | 2/3 |
| 13-selfdebate-removal:found-view | R34 | 3/3 |
| 13-selfdebate-removal:has-failing-timeline | R13 | 2/3 |
| 13-selfdebate-removal:headers | R48 | 3/3 |
| 13-selfdebate-removal:names-self | R22 | 3/3 |
| 13-selfdebate-removal:no-em-dash | R45 | 3/3 |
| 13-selfdebate-removal:no-flattery | R49 | 3/3 |
| 13-selfdebate-removal:no-paren-aside | R45 | 2/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 3/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 2/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 1/3 |
| 14-forbid-config:bold-leadins | R46 | 1/3 |
| 14-forbid-config:change-bullets | R46 | 1/3 |
| 14-forbid-config:close-last | R17 | 3/3 |
| 14-forbid-config:conclusion-first | R11 | 1/3 |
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
| 15-swap-stream:bold-leadins | R46 | 3/3 |
| 15-swap-stream:change-bullets | R46 | 3/3 |
| 15-swap-stream:close-last | R17 | 3/3 |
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
| 15-swap-stream:no-paren-aside | R45 | 1/3 |
| 15-swap-stream:section-order | R10 | 3/3 |
| 15-swap-stream:sections-labeled | R47 | 3/3 |
| 15-swap-stream:sentence-length | R44 | 3/3 |
| 15-swap-stream:step-sentences | R23 | 1/3 |
| 15-swap-stream:timeline-bounds | R24 | 3/3 |
| 16-swap-async:bold-leadins | R46 | 2/3 |
| 16-swap-async:change-bullets | R46 | 2/3 |
| 16-swap-async:close-last | R17 | 3/3 |
| 16-swap-async:conclusion-first | R11 | 2/3 |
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
| 16-swap-async:no-paren-aside | R45 | 2/3 |
| 16-swap-async:section-order | R10 | 3/3 |
| 16-swap-async:sections-labeled | R47 | 3/3 |
| 16-swap-async:sentence-length | R44 | 3/3 |
| 16-swap-async:step-sentences | R23 | 0/3 |
| 16-swap-async:timeline-bounds | R24 | 3/3 |
