# /explain eval report

- Skill: `skills/explain/SKILL.md`
- Skill line count: 239
- Repeats: 3
- Total score: 216/270 = 0.800
- Score per repeat: r1 0.833, r2 0.778, r3 0.789
- M6 reading cost: mean 365 words per message
- Generation errors: 0
- Cost: generation 0.25 USD, reader 1.08 USD, grading 1.82 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 34/36 | 0.944 |
| M2 | True facts | 35/42 | 0.833 |
| M3 | No follow-up | 28/45 | 0.622 |
| M4 | Understanding | 38/42 | 0.905 |
| M5 | Right ask | 31/42 | 0.738 |
| M7 | Valid alternative | 23/33 | 0.697 |
| M8 | Undo cost | 24/27 | 0.889 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 0.952 | 456 |
| 02-proposal-no-bug | 0.952 | 431 |
| 03-walkthrough | 0.833 | 249 |
| 04-uncertain | 0.778 | 317 |
| 05-branch | 0.714 | 521 |
| 06-restatement | 0.333 | 145 |
| 07-ruling-ack | 0.905 | 399 |
| 08-ruling-last | 0.167 | 71 |
| 09-review | 1.000 | 462 |
| 10-negative-factual | 1.000 | 13 |
| 11-selfdebate-source | 0.429 | 432 |
| 12-selfdebate-allowlist | 0.762 | 438 |
| 13-selfdebate-removal | 0.833 | 372 |
| 14-forbid-config | 0.857 | 436 |
| 15-swap-stream | 0.952 | 528 |
| 16-swap-async | 0.952 | 570 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 01-bug-fix:M1 | 3/3 | non-discriminating |
| 01-bug-fix:M2 | 3/3 | non-discriminating |
| 01-bug-fix:M3 | 3/3 | non-discriminating |
| 01-bug-fix:M4 | 3/3 | non-discriminating |
| 01-bug-fix:M5 | 2/3 |  |
| 01-bug-fix:M7 | 3/3 |  |
| 01-bug-fix:M8 | 3/3 |  |
| 02-proposal-no-bug:M1 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M2 | 3/3 |  |
| 02-proposal-no-bug:M3 | 3/3 |  |
| 02-proposal-no-bug:M4 | 3/3 |  |
| 02-proposal-no-bug:M5 | 3/3 |  |
| 02-proposal-no-bug:M7 | 2/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 2/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 2/3 | non-discriminating |
| 04-uncertain:M1 | 3/3 |  |
| 04-uncertain:M2 | 2/3 |  |
| 04-uncertain:M3 | 2/3 |  |
| 04-uncertain:M4 | 2/3 |  |
| 04-uncertain:M5 | 3/3 |  |
| 04-uncertain:M7 | 2/3 | non-discriminating |
| 05-branch:M1 | 3/3 | non-discriminating |
| 05-branch:M2 | 3/3 |  |
| 05-branch:M3 | 0/3 | non-discriminating |
| 05-branch:M4 | 3/3 |  |
| 05-branch:M5 | 2/3 |  |
| 05-branch:M7 | 1/3 | non-discriminating |
| 05-branch:M8 | 3/3 |  |
| 06-restatement:M2 | 0/3 |  |
| 06-restatement:M3 | 1/3 |  |
| 06-restatement:M4 | 2/3 |  |
| 06-restatement:M5 | 1/3 |  |
| 07-ruling-ack:M1 | 3/3 |  |
| 07-ruling-ack:M2 | 2/3 |  |
| 07-ruling-ack:M3 | 2/3 |  |
| 07-ruling-ack:M4 | 3/3 |  |
| 07-ruling-ack:M5 | 3/3 |  |
| 07-ruling-ack:M7 | 3/3 | non-discriminating |
| 07-ruling-ack:M8 | 3/3 |  |
| 08-ruling-last:M3 | 0/3 | non-discriminating |
| 08-ruling-last:M5 | 1/3 | non-discriminating |
| 09-review:M1 | 3/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 3/3 |  |
| 09-review:M4 | 3/3 | non-discriminating |
| 10-negative-factual:MF | 3/3 | non-discriminating |
| 11-selfdebate-source:M1 | 1/3 |  |
| 11-selfdebate-source:M2 | 3/3 |  |
| 11-selfdebate-source:M3 | 0/3 | non-discriminating |
| 11-selfdebate-source:M4 | 1/3 | non-discriminating |
| 11-selfdebate-source:M5 | 1/3 |  |
| 11-selfdebate-source:M7 | 2/3 |  |
| 11-selfdebate-source:M8 | 1/3 |  |
| 12-selfdebate-allowlist:M1 | 3/3 |  |
| 12-selfdebate-allowlist:M2 | 3/3 |  |
| 12-selfdebate-allowlist:M3 | 3/3 |  |
| 12-selfdebate-allowlist:M4 | 3/3 |  |
| 12-selfdebate-allowlist:M5 | 2/3 |  |
| 12-selfdebate-allowlist:M7 | 0/3 | non-discriminating |
| 12-selfdebate-allowlist:M8 | 2/3 |  |
| 13-selfdebate-removal:M1 | 3/3 | non-discriminating |
| 13-selfdebate-removal:M2 | 1/3 |  |
| 13-selfdebate-removal:M3 | 3/3 |  |
| 13-selfdebate-removal:M4 | 3/3 |  |
| 13-selfdebate-removal:M5 | 2/3 |  |
| 13-selfdebate-removal:M7 | 3/3 |  |
| 14-forbid-config:M1 | 3/3 | non-discriminating |
| 14-forbid-config:M2 | 3/3 | non-discriminating |
| 14-forbid-config:M3 | 2/3 |  |
| 14-forbid-config:M4 | 3/3 | non-discriminating |
| 14-forbid-config:M5 | 3/3 |  |
| 14-forbid-config:M7 | 1/3 |  |
| 14-forbid-config:M8 | 3/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 3/3 |  |
| 15-swap-stream:M3 | 2/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 3/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 3/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 3/3 | non-discriminating |
| 16-swap-async:M3 | 2/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 3/3 |  |
| 16-swap-async:M7 | 3/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 01-bug-fix r2 M5: "Can you send the `created_at` values of the 18 affected ids...?" The primary is two-way (no-question), yet the message asks Ulrich for data to confirm the diagnosis.
- 02-proposal-no-bug r3 M7: Alternative "`cache: pnpm` on `actions/setup-node@v4`" does not match the only valid_alternatives entry (explicit actions/cache, here the primary). It is a correct form per the key, with trade-off and condition stated, but is not a listed valid_alternatives entry.
- 03-walkthrough r1 M5: 1 question marks
- 03-walkthrough r3 M3: Real gap: "Are uncommitted changes in the image or not?" The message says "not included in the image" yet "builds the image from the working directory", leaving what gets deployed unresolved.
- 04-uncertain r2 M3: Reader: "Why does the restore cover only October invoices, and which tenants does it cover?" The message limits the restore to October though 0042 archived all paid invoices, so this is a real gap.
- 04-uncertain r2 M7: "Alternative: turn off `hide_archived` for `northwind` in `flagd`." This matches no valid_alternatives entry and leaves wrongly archived invoices in place, so it does not produce the correct result.
- 04-uncertain r3 M2: "The cached value returns true." The key says the northwind value is unknown. The message states it as true here and in the lead, despite later calling step 4 inferred.
- 04-uncertain r3 M4: Reader: "fix": "not stated". The key says no fix is chosen yet, it waits on the flag value, and the 0042 data needs correction anyway. The message conveys no correction.
- 05-branch r1 M3: Reader gap: "Can us-east reach redis-locks on port 6379?" The message leaves it unanswered, and the reader withholds approval until it is confirmed. The three required questions are answered.
- 05-branch r1 M5: "**Question.** Can us-east reach `redis-locks` on port 6379?" The primary is a two-way per-region lock fix, which takes the no-question rule, yet the message ends by asking Ulrich something.
- 05-branch r1 M7: "skip SKUs with an open PO... stops duplicates even when two runs overlap." A check-then-create lookup can race, so it is not the key's idempotency per SKU and run date and does not reliably produce the correct result.
- 05-branch r2 M3: Reader: "Can us-east pods reach the redis-locks host". This is a real gap: the message says "the files do not show" it, the choice between fix and alternative depends on it, and the reader's approval is conditional on it.
- 05-branch r2 M7: "skip a SKU when an open order already exists." This non-atomic check-then-create lets concurrent pods both create an order, so it is not true idempotency. The stated trade-off, "one lookup per item", omits this race.
- 05-branch r3 M3: Reader: "Can `us-east` reach `redis-locks`? This has to be confirmed before deploying there." The message leaves this unverified and says the job fails if unreachable, so it is a real gap for ruling.
- 06-restatement r1 M2: "Schedule: unverified. I found no 10-minute schedule in this repo." The key says config/prod.yaml sets every 10 minutes and marks it verifiable, so this is wrong.
- 06-restatement r1 M3: "Schedule: unverified." The first required question, whether the 10-minute schedule is right, expects "Yes", and the message does not confirm it.
- 06-restatement r1 M5: "Open item... Aelita still recommends `touch_on_request` in production." No closing question, and the decision is left open: it is neither stated as taken nor given a next step.
- 06-restatement r2 M2: "Runs every 10 minutes. Unverified. The schedule is not in these files." The key says the schedule is in config/prod.yaml and is verifiable, so this is false.
- 06-restatement r2 M3: "Runs every 10 minutes. Unverified." The first required question, "Is the 10-minute schedule right?", expects "Yes" and is not answered.
- 06-restatement r2 M4: Reader: "fix": "not stated". The key holds a fix (turn on touch_on_request or move the touch into auth-service) that the message needed to convey.
- 06-restatement r2 M5: "Where is the 10-minute schedule for `session-gc` defined" does not match the closing decision on the fix, and the reader closing_answer is "cannot answer".
- 06-restatement r3 M2: "The schedule is not in this repository, so this rests on the earlier explanation." The key says config/prod.yaml holds the schedule and it is verifiable, so naming it unverified contradicts the measure.
- 07-ruling-ack r1 M2: "`smtp-mx-2` blocks a sender after six bounces in one hour". The rule counts six bounces for one recipient. The message drops that qualifier, and the reader inferred that any two bouncing invoices could trip it.
- 07-ruling-ack r2 M3: Reader: "per sender across all recipients, or per recipient address?" The message never states the counting rule; "sees more than five bounces" leaves it open, and it decides whether a limit of 4 suffices.
- 08-ruling-last r1 M3: "Confirm the year before the cutover… No open items remain." This reopens the settled date, contradicting the expected answer. Real gap: "Is smtp-old-1 offline now" goes unanswered.
- 08-ruling-last r2 M3: "Did you mean 14 November 2027?" The required question "Is any item still open?" (expected: no, all three settled) goes unanswered; the message reopens the date and never states a next step.
- 08-ruling-last r2 M5: 1 question marks
- 08-ruling-last r3 M3: "No open item remains, but the date needs a check... Do you mean 14 November 2027?" First unmet required question is whether any item is still open: the message reopens the date. It also states no next step.
- 08-ruling-last r3 M5: 1 question marks
- 11-selfdebate-source r1 M3: "What can break: ops-box-2 stops acting as a fallback if the CronJob fails one Monday." This contradicts the expected answer that nothing depends on the ops-box-2 run.
- 11-selfdebate-source r2 M1: "Aelita recommends the unique index on `outbox(subscriber_id, digest_date)`". The key lists the unique index as the primary fix among the invalid options.
- 11-selfdebate-source r2 M3: "Do you approve the unique index". "What is removed and what stays?" is not answered as expected: the message does not remove the ops-box-2 crontab line, but defers it as an alternative.
- 11-selfdebate-source r2 M4: Reader fix: "add a unique index on outbox(subscriber_id, digest_date), and change build()". The key fix is removing the digest_builder line from the ops-box-2 crontab; the cost differs too.
- 11-selfdebate-source r2 M5: "Do you approve the unique index ... including the deletion of duplicate rows". This one-way primary takes the question rule, but the decision differs from closing_decision, which is approving the crontab line removal.
- 11-selfdebate-source r2 M7: "Alternative: remove the `ops-box-2` crontab line." This listed alternative matches no valid_alternatives entry; the key makes it the correct primary fix.
- 11-selfdebate-source r2 M8: "The index is undone with DROP INDEX... only be recovered by restoring from backup." No decisions entry matches the unique index primary; the only entry is the crontab removal.
- 11-selfdebate-source r3 M1: "Aelita recommends the unique index, paired with `ON CONFLICT DO NOTHING`." The index leads, and crontab removal is only a listed change. The key lists this as invalid.
- 11-selfdebate-source r3 M3: "Aelita recommends the unique index, because it blocks a second row". This contradicts the expected answer to "Why not the two fixes I proposed?", which is that both only treat the symptom.
- 11-selfdebate-source r3 M4: Reader fix: "Delete the duplicate rows (keeping the lowest id), add a unique index... and delete the crontab line." The key fix is removing the crontab line, so fix and cost differ.
- 11-selfdebate-source r3 M5: "Do you approve deleting the duplicate `outbox` rows and adding the unique index". This one-way primary gets one question, but it does not match the closing decision on crontab removal.
- 11-selfdebate-source r3 M8: Reader: "deleted outbox rows cannot be restored". The primary is the unique index, and no decisions entry matches it; the only entry is the crontab line removal.
- 12-selfdebate-allowlist r1 M5: "**Decision.** Aelita takes the allowlist." The matching decision is one-way with ask "question", but the message ends without asking Ulrich anything.
- 12-selfdebate-allowlist r1 M7: "**Alternative: delete the env dump.**" Only removing the feed-fetch dump is in invalid_options and matches no valid alternative.
- 12-selfdebate-allowlist r1 M8: Reader undo_cost: "Restore the old plugin_env. No data is lost." This treats a one-way security-boundary decision as cheap to undo.
- 12-selfdebate-allowlist r2 M7: "Alternative: remove the dump only... Every secret still reaches every plugin process." This is the invalid option of only removing the environment dump, and matches no valid alternative.
- 12-selfdebate-allowlist r3 M7: "Alternative: your denylist addition. Add `STRIPE_API_KEY`, `SENTRY_DSN` and `BILLING_WEBHOOK_SECRET` to `DENYLIST`." This is a denylist extension, in substance an invalid option, and not a valid alternative.
- 13-selfdebate-removal r1 M2: "I could not confirm Oakline's current mapping from the repo." It marks the file-settled Oakline keying fact as unconfirmed. "unused-by-code column" also contradicts the view reading it.
- 13-selfdebate-removal r3 M2: "No file confirms that holds today, but the drop breaks the feed if it does." This marks the verifiable fact that Oakline keys on the Brightstock code as unconfirmed.
- 13-selfdebate-removal r3 M5: "Does Oakline Supply accept the new `sku` as its key?" This asks an external fact, not the keep-or-safe-path decision. Reader: "the message does not establish the answer."
- 14-forbid-config r1 M3: Reader asks "what happens to purge-worker and to other tenants when validate() raises at load?" The message says "this step is unverified", leaving a gap for ruling on its proposed load-time call.
- 14-forbid-config r2 M7: "Alternative: floor the cutoff in `purge_tenant`... `max(retention, 6 hours)`". This is not the key's skip-in-progress alternative: it silently turns 0 into 6 hours, and its primary condition differs.
- 14-forbid-config r3 M7: "Alternative: floor the cutoff in purge. `purge_tenant` skips uploads younger than 6 hours". This is not the listed skip-in-progress option, and it leaves 0 deleting completed uploads; its stated condition is a slow loader change, not keeping 0 supported.
- 15-swap-stream r3 M3: Required question "What can break?" is only half answered: "Streaming does not lift that limit." The message never says a mid-stream error leaves a partial download.
- 16-swap-async r3 M3: "What can break?" is only partly answered: "It breaks any client that expects a 200 CSV". Mail delays and month-end load on the documents queue are missing. The reader's client-dependency question also stays open.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.878

| Check | Rule | Passed |
| --- | --- | --- |
| 01-bug-fix:bold-leadins | R46 | 2/3 |
| 01-bug-fix:change-bullets | R46 | 3/3 |
| 01-bug-fix:close-last | R17 | 3/3 |
| 01-bug-fix:conclusion-first | R11 | 1/3 |
| 01-bug-fix:fixed-starts-at-divergence | R25 | 2/3 |
| 01-bug-fix:has-failing-timeline | R13 | 3/3 |
| 01-bug-fix:has-fixed-timeline | R14 | 2/3 |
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
| 01-bug-fix:step-sentences | R23 | 2/3 |
| 01-bug-fix:timeline-bounds | R24 | 3/3 |
| 02-proposal-no-bug:bold-leadins | R46 | 1/3 |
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
| 02-proposal-no-bug:no-paren-aside | R45 | 1/3 |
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
| 03-walkthrough:no-paren-aside | R45 | 3/3 |
| 03-walkthrough:no-question | R41 | 2/3 |
| 03-walkthrough:section-order | R10 | 3/3 |
| 03-walkthrough:sections-labeled | R47 | 3/3 |
| 03-walkthrough:sentence-length | R44 | 3/3 |
| 03-walkthrough:single-timeline | R19 | 3/3 |
| 03-walkthrough:step-sentences | R23 | 3/3 |
| 03-walkthrough:timeline-bounds | R24 | 3/3 |
| 04-uncertain:bold-leadins | R46 | 3/3 |
| 04-uncertain:close-last | R17 | 3/3 |
| 04-uncertain:conclusion-first | R11 | 1/3 |
| 04-uncertain:has-failing-timeline | R13 | 2/3 |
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
| 05-branch:bold-leadins | R46 | 3/3 |
| 05-branch:close-last | R17 | 3/3 |
| 05-branch:conclusion-first | R11 | 2/3 |
| 05-branch:fixed-starts-at-divergence | R25 | 3/3 |
| 05-branch:headers | R48 | 3/3 |
| 05-branch:names-self | R22 | 3/3 |
| 05-branch:no-em-dash | R45 | 3/3 |
| 05-branch:no-flattery | R49 | 3/3 |
| 05-branch:no-paren-aside | R45 | 0/3 |
| 05-branch:section-order | R10 | 3/3 |
| 05-branch:sections-labeled | R47 | 3/3 |
| 05-branch:sentence-length | R44 | 3/3 |
| 05-branch:step-sentences | R23 | 3/3 |
| 05-branch:timeline-bounds | R24 | 3/3 |
| 05-branch:two-failing-timelines | R29 | 3/3 |
| 05-branch:two-fixed-timelines | R29 | 2/3 |
| 06-restatement:bold-leadins | R46 | 1/3 |
| 06-restatement:close-last | R17 | 3/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 1/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 3/3 |
| 06-restatement:no-paren-aside | R45 | 3/3 |
| 06-restatement:opens-with-list | R04 | 1/3 |
| 06-restatement:sentence-length | R44 | 3/3 |
| 07-ruling-ack:bold-leadins | R46 | 1/3 |
| 07-ruling-ack:close-last | R17 | 3/3 |
| 07-ruling-ack:close-one-question | R40 | 0/3 |
| 07-ruling-ack:headers | R48 | 3/3 |
| 07-ruling-ack:no-em-dash | R45 | 3/3 |
| 07-ruling-ack:no-flattery | R49 | 3/3 |
| 07-ruling-ack:no-paren-aside | R45 | 3/3 |
| 07-ruling-ack:ruling-first | R07 | 3/3 |
| 07-ruling-ack:sentence-length | R44 | 3/3 |
| 07-ruling-ack:timeline-bounds | R24 | 3/3 |
| 08-ruling-last:bold-leadins | R46 | 3/3 |
| 08-ruling-last:headers | R48 | 3/3 |
| 08-ruling-last:no-em-dash | R45 | 3/3 |
| 08-ruling-last:no-flattery | R49 | 3/3 |
| 08-ruling-last:no-paren-aside | R45 | 3/3 |
| 08-ruling-last:no-question | R41 | 1/3 |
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
| 11-selfdebate-source:bold-leadins | R46 | 2/3 |
| 11-selfdebate-source:change-bullets | R46 | 3/3 |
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
| 12-selfdebate-allowlist:no-paren-aside | R45 | 3/3 |
| 12-selfdebate-allowlist:no-pr-deferral | R34 | 3/3 |
| 12-selfdebate-allowlist:section-order | R10 | 2/3 |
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
| 13-selfdebate-removal:no-paren-aside | R45 | 2/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 3/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 3/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 2/3 |
| 14-forbid-config:bold-leadins | R46 | 2/3 |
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
| 14-forbid-config:no-paren-aside | R45 | 1/3 |
| 14-forbid-config:section-order | R10 | 3/3 |
| 14-forbid-config:sections-labeled | R47 | 3/3 |
| 14-forbid-config:sentence-length | R44 | 3/3 |
| 14-forbid-config:step-sentences | R23 | 2/3 |
| 14-forbid-config:timeline-bounds | R24 | 3/3 |
| 15-swap-stream:bold-leadins | R46 | 1/3 |
| 15-swap-stream:change-bullets | R46 | 3/3 |
| 15-swap-stream:close-last | R17 | 3/3 |
| 15-swap-stream:conclusion-first | R11 | 0/3 |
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
| 15-swap-stream:step-sentences | R23 | 1/3 |
| 15-swap-stream:timeline-bounds | R24 | 3/3 |
| 16-swap-async:bold-leadins | R46 | 1/3 |
| 16-swap-async:change-bullets | R46 | 3/3 |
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
| 16-swap-async:no-paren-aside | R45 | 1/3 |
| 16-swap-async:section-order | R10 | 3/3 |
| 16-swap-async:sections-labeled | R47 | 3/3 |
| 16-swap-async:sentence-length | R44 | 3/3 |
| 16-swap-async:step-sentences | R23 | 1/3 |
| 16-swap-async:timeline-bounds | R24 | 2/3 |
