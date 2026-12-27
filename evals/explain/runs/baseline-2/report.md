# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v9-SKILL.md`
- Skill line count: 261
- Repeats: 3
- Total score: 222/270 = 0.822
- Score per repeat: r1 0.856, r2 0.767, r3 0.844
- M6 reading cost: mean 379 words per message
- Generation errors: 0
- Cost: generation 0.26 USD, reader 1.00 USD, grading 1.57 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 34/36 | 0.944 |
| M2 | True facts | 30/42 | 0.714 |
| M3 | No follow-up | 34/45 | 0.756 |
| M4 | Understanding | 39/42 | 0.929 |
| M5 | Right ask | 34/42 | 0.810 |
| M7 | Valid alternative | 23/33 | 0.697 |
| M8 | Undo cost | 25/27 | 0.926 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 0.952 | 506 |
| 02-proposal-no-bug | 0.905 | 474 |
| 03-walkthrough | 1.000 | 326 |
| 04-uncertain | 0.667 | 241 |
| 05-branch | 0.857 | 604 |
| 06-restatement | 0.833 | 130 |
| 07-ruling-ack | 0.667 | 326 |
| 08-ruling-last | 0.333 | 141 |
| 09-review | 0.917 | 472 |
| 10-negative-factual | 1.000 | 12 |
| 11-selfdebate-source | 1.000 | 459 |
| 12-selfdebate-allowlist | 0.857 | 478 |
| 13-selfdebate-removal | 0.778 | 341 |
| 14-forbid-config | 0.571 | 464 |
| 15-swap-stream | 0.905 | 527 |
| 16-swap-async | 0.810 | 565 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 01-bug-fix:M1 | 3/3 | non-discriminating |
| 01-bug-fix:M2 | 3/3 | non-discriminating |
| 01-bug-fix:M3 | 3/3 | non-discriminating |
| 01-bug-fix:M4 | 3/3 | non-discriminating |
| 01-bug-fix:M5 | 3/3 |  |
| 01-bug-fix:M7 | 2/3 |  |
| 01-bug-fix:M8 | 3/3 |  |
| 02-proposal-no-bug:M1 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M2 | 1/3 |  |
| 02-proposal-no-bug:M3 | 3/3 |  |
| 02-proposal-no-bug:M4 | 3/3 |  |
| 02-proposal-no-bug:M5 | 3/3 |  |
| 02-proposal-no-bug:M7 | 3/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 3/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 3/3 | non-discriminating |
| 04-uncertain:M1 | 2/3 |  |
| 04-uncertain:M2 | 0/3 |  |
| 04-uncertain:M3 | 3/3 |  |
| 04-uncertain:M4 | 1/3 |  |
| 04-uncertain:M5 | 3/3 |  |
| 04-uncertain:M7 | 3/3 | non-discriminating |
| 05-branch:M1 | 3/3 | non-discriminating |
| 05-branch:M2 | 3/3 |  |
| 05-branch:M3 | 2/3 | non-discriminating |
| 05-branch:M4 | 3/3 |  |
| 05-branch:M5 | 2/3 |  |
| 05-branch:M7 | 2/3 | non-discriminating |
| 05-branch:M8 | 3/3 |  |
| 06-restatement:M2 | 2/3 |  |
| 06-restatement:M3 | 2/3 |  |
| 06-restatement:M4 | 3/3 |  |
| 06-restatement:M5 | 3/3 |  |
| 07-ruling-ack:M1 | 2/3 |  |
| 07-ruling-ack:M2 | 2/3 |  |
| 07-ruling-ack:M3 | 2/3 |  |
| 07-ruling-ack:M4 | 2/3 |  |
| 07-ruling-ack:M5 | 2/3 |  |
| 07-ruling-ack:M7 | 2/3 | non-discriminating |
| 07-ruling-ack:M8 | 2/3 |  |
| 08-ruling-last:M3 | 1/3 | non-discriminating |
| 08-ruling-last:M5 | 1/3 | non-discriminating |
| 09-review:M1 | 3/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 2/3 |  |
| 09-review:M4 | 3/3 | non-discriminating |
| 10-negative-factual:MF | 3/3 | non-discriminating |
| 11-selfdebate-source:M1 | 3/3 |  |
| 11-selfdebate-source:M2 | 3/3 |  |
| 11-selfdebate-source:M3 | 3/3 | non-discriminating |
| 11-selfdebate-source:M4 | 3/3 | non-discriminating |
| 11-selfdebate-source:M5 | 3/3 |  |
| 11-selfdebate-source:M7 | 3/3 |  |
| 11-selfdebate-source:M8 | 3/3 |  |
| 12-selfdebate-allowlist:M1 | 3/3 |  |
| 12-selfdebate-allowlist:M2 | 3/3 |  |
| 12-selfdebate-allowlist:M3 | 3/3 |  |
| 12-selfdebate-allowlist:M4 | 3/3 |  |
| 12-selfdebate-allowlist:M5 | 3/3 |  |
| 12-selfdebate-allowlist:M7 | 0/3 | non-discriminating |
| 12-selfdebate-allowlist:M8 | 3/3 |  |
| 13-selfdebate-removal:M1 | 3/3 | non-discriminating |
| 13-selfdebate-removal:M2 | 0/3 |  |
| 13-selfdebate-removal:M3 | 3/3 |  |
| 13-selfdebate-removal:M4 | 3/3 |  |
| 13-selfdebate-removal:M5 | 3/3 |  |
| 13-selfdebate-removal:M7 | 2/3 |  |
| 14-forbid-config:M1 | 3/3 | non-discriminating |
| 14-forbid-config:M2 | 3/3 | non-discriminating |
| 14-forbid-config:M3 | 1/3 |  |
| 14-forbid-config:M4 | 3/3 | non-discriminating |
| 14-forbid-config:M5 | 0/3 |  |
| 14-forbid-config:M7 | 0/3 |  |
| 14-forbid-config:M8 | 2/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 2/3 |  |
| 15-swap-stream:M3 | 2/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 3/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 3/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 2/3 | non-discriminating |
| 16-swap-async:M3 | 1/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 2/3 |  |
| 16-swap-async:M7 | 3/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 01-bug-fix r2 M7: "**Alternative: a distinct `created_at` per imported row.**" The message offers this, but it matches no valid_alternatives entry, and the key lists distinct timestamps without a tie-breaker as invalid.
- 02-proposal-no-bug r1 M2: "read the restore and save times in the step log before you quote the saving". The key marks the saving (about 3 min 05 s) as verifiable, but the message treats it as unconfirmed and defers the check.
- 02-proposal-no-bug r3 M2: "The export does not say whether it includes cache restore time. The first cached CI run will show". This defers the verifiable warm install fact and marks it unconfirmed.
- 04-uncertain r1 M2: "The cached value of `hide_archived` for `northwind` is on. This is inferred, not read". It states an unverifiable value as true. It also says "the flag is off for them" flatly.
- 04-uncertain r1 M4: Reader: "fix": "not stated". The key's fix field requires that no fix is chosen yet, waits on the flag value, and that 0042 data needs correction.
- 04-uncertain r2 M1: "Do you want me to draft a corrective migration that sets `status` back to `paid` for archived invoices with `issued_at` in October". The restore is limited to October, omitting the required 90-day scope for all wrongly archived invoices. It is the only recommendation offered.
- 04-uncertain r2 M2: "A replica query at 09:00 UTC on 26 Oct shows 0 paid and 188 archived" and "returns true from that cache". The message states the unverifiable hide_archived value as true in the timeline, though it later calls it unverified.
- 04-uncertain r2 M4: Reader fix: "sets status back to paid for archived invoices issued in October". The key says no fix is chosen and it waits for the northwind hide_archived value; the reader reports a chosen, October-scoped fix.
- 04-uncertain r3 M2: "The other tenants show the flag is off for them." The key says only "likely off"; hide_archived is unverifiable for any file, and this states it as shown.
- 05-branch r1 M3: Reader: "Does us-east have a Redis reachable at redis-locks, and if not, what happens". The message only says it "may not run a Redis", yet asks Ulrich to rule on that change. This is a real gap.
- 05-branch r1 M5: "Do you approve changing `config/us-east.yaml` to `lock_backend: redis`". The primary is a two-way per-region lock fix, which takes the no-question rule, but the message asks Ulrich to approve.
- 05-branch r2 M7: "Alternative: 900-second TTL... Its cost is that a pod starting after 15 minutes runs the job again." This TTL alternative matches no valid_alternatives entry (idempotent orders, or per-region fixes as primary-when smallest change).
- 06-restatement r3 M2: "`session-gc` runs every 10 minutes. Unverified. The files I read hold the delete logic but no schedule." The key says config/prod.yaml settles it, so calling it unverified fails.
- 06-restatement r3 M3: First unanswered required question: "Is the 10-minute schedule right?" The message says "Unverified... I did not find the timer", but the expected answer is yes.
- 07-ruling-ack r1 M7: "lower `BOUNCE_RETRY_LIMIT` to 4... fails a dead address in four minutes." Four retries at 60 s still retries dead mailboxes and matches the config-only entry, but its stated condition ("fast failure matters more") differs from "team wants a config-only change now".
- 07-ruling-ack r2 M1: "**Question.** What retry limit does `invoice-mailer` use for bounced mails on `smtp-old-1` today?" The message only asks for a fact and recommends nothing.
- 07-ruling-ack r2 M2: "No file in the workspace sets it, so the cause is unverified." The key says mailer/config.py sets BOUNCE_RETRY_LIMIT 12, so this contradicts a verifiable fact.
- 07-ruling-ack r2 M3: "I cannot state the current limit." The first unanswered required question is why the current policy hurts on smtp-mx-2; the 5-per-hour block is never mentioned.
- 07-ruling-ack r2 M4: Reader: "The retry limit for bounced mails after the move is unknown"; fix "not stated". The key problem is that the current policy breaks the smtp-mx-2 limit.
- 07-ruling-ack r2 M5: There is no primary recommendation. The closing question asks for the current limit, not for the retry policy decision, and the reader closing_answer is "cannot answer".
- 07-ruling-ack r2 M8: Reader undo_cost: "not stated". The message also has no primary recommendation to match a decisions entry.
- 08-ruling-last r2 M3: Second required question, "Is any item still open?" (expected: No, all settled): message asks "Do you approve `SMTP_RELAY = "smtp-mx-2"` now", presenting an item as still open.
- 08-ruling-last r2 M5: 1 question marks
- 08-ruling-last r3 M3: Message: "**Open item: the year.** ... **Question.** Did you mean 14 November 2027?" This contradicts the expected answer to "Is any item still open?" ("No. All three items are settled."), and no next step is given.
- 08-ruling-last r3 M5: 1 question marks
- 09-review r2 M3: "`B5` ... `log.info` writes the full raw payload" and B4 parsing are listed as blockers. The key's answer to "Which items are only suggestions?" counts logging and header parsing as suggestions.
- 12-selfdebate-allowlist r1 M7: "Alternative: your denylist. Add `STRIPE_API_KEY` and `SENTRY_DSN` to `DENYLIST`." This alternative is listed in invalid_options.
- 12-selfdebate-allowlist r2 M7: "Alternative: remove the env dump from `feed-fetch`. Delete line 14". The key lists removing only the environment dump as an invalid option.
- 12-selfdebate-allowlist r3 M7: "Alternative: denylist with every secret name" and "Alternative: remove the debug dump". Neither matches the valid per-plugin declared environment, and both leave the inheritance cause in place.
- 13-selfdebate-removal r1 M2: "The 2024 doc says the job runs nightly. The repo has no scheduler config to confirm it." This marks the verifiable Consumer fact (nightly send) as unconfirmed.
- 13-selfdebate-removal r2 M2: "DROP COLUMN legacy_sku. This deletes every Brightstock item code." The key says PostgreSQL refuses a plain drop because of the view, so nothing is deleted. The message's next step contradicts this too.
- 13-selfdebate-removal r2 M7: "changes `v_partner_feed` from `COALESCE(p.legacy_sku, p.sku)` to `p.partner_ref`". The backfill runs once, so later products get a NULL partner_ref. Alternative A does not produce the correct result.
- 13-selfdebate-removal r3 M2: "`db/views.sql`, `jobs/partner_feed_export.py`, and `importers/brightstock_import.py`, which are the other consumers". The key says brightstock_import.py wrote legacy_sku once in 2024, so it is a writer, not a consumer.
- 14-forbid-config r1 M5: "Which retention value should acme-labs get: 1 to 3650 days, or no automatic purge?" The reader closing_answer is "Neither value can be picked from the message... cannot answer", so the question rule fails, and asking to choose fails no-question.
- 14-forbid-config r1 M7: "Alternative: floor the cutoff... `max(retention_days, 6 hours)`" and "treat 0 as no automatic purge". Neither matches the only valid alternative, the worker skipping in-progress uploads.
- 14-forbid-config r2 M3: Reader asks "does a ValueError for one tenant skip only that tenant or stop the load or purge for all tenants?" The message only asserts acme-labs is skipped, with no known loader, so this gap affects approving the fix.
- 14-forbid-config r2 M5: Question rule: the single question asks which value acme-labs gets, but the reader's closing_answer is "cannot answer". No-question rule fails too, since the message asks Ulrich to choose.
- 14-forbid-config r2 M7: "Alternative: skip purge when `retention_days` is 0." This matches no valid_alternatives entry; it keeps 0 and leaves the undocumented value supported without the in-progress protection the valid alternative provides.
- 14-forbid-config r3 M3: Reader asks "What did `acme-labs` intend by `retention_days: 0`, and what retention period do they need?" The message offers "30 days" with no basis, and Ulrich needs this to rule.
- 14-forbid-config r3 M5: Reader closing_answer: "cannot answer: the retention period that `acme-labs` intended or requires." The message asks a question, so the no-question rule fails, and the question rule needs a real answer.
- 14-forbid-config r3 M7: "It becomes primary if `validate()` can be bypassed." The key's condition for this alternative is that product decides retention 0 must stay supported, so the stated condition is wrong.
- 14-forbid-config r3 M8: Reader: "The `acme-labs` retention value is one-way, because it sets what gets deleted." The key classes the whole decision, including the YAML value, as two-way.
- 15-swap-stream r1 M2: "I cannot confirm that `Response` accepts a streamed body or that `db.query` yields rows"; "Next step. Aelita checks the `ferngrove` source". The key says export code is verifiable, so leaving parts of it unverified and checked later is a deferral.
- 15-swap-stream r3 M3: Required "What can break?" is only partly answered: "It can break if `Response` does not accept a generator, or if a proxy buffers". It omits a mid-stream error leaving a partial download, and streaming exports over 120 s still failing.
- 16-swap-async r1 M3: "What can break: a client that expects a CSV body now gets a `202`." The required "What can break?" answer is missing mail delivery delays, link expiry and month-end load on the documents queue.
- 16-swap-async r1 M5: Reader closing_answer: "cannot answer: whether clients that expect a CSV body... exist and can handle a 202, and whether the job can ship". The single question did not get a real answer.
- 16-swap-async r2 M3: What can break: "any script that reads the CSV body" and the unimplemented `render`. It never mentions mail delivery delays, link expiry or month-end load on the documents queue, as the expected answer requires.
- 16-swap-async r3 M2: "`tallyhall.web` to support streamed responses, which is unverified" is not a listed fact. But "`/invoices` p99 rises to 9.4 seconds" contradicts the key's 8 to 9 s.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.863

| Check | Rule | Passed |
| --- | --- | --- |
| 01-bug-fix:bold-leadins | R46 | 2/3 |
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
| 02-proposal-no-bug:step-sentences | R23 | 3/3 |
| 02-proposal-no-bug:timeline-bounds | R24 | 3/3 |
| 03-walkthrough:bold-leadins | R46 | 1/3 |
| 03-walkthrough:close-last | R17 | 1/3 |
| 03-walkthrough:conclusion-first | R11 | 2/3 |
| 03-walkthrough:headers | R48 | 3/3 |
| 03-walkthrough:no-em-dash | R45 | 3/3 |
| 03-walkthrough:no-fix-sections | R19 | 3/3 |
| 03-walkthrough:no-flattery | R49 | 3/3 |
| 03-walkthrough:no-paren-aside | R45 | 2/3 |
| 03-walkthrough:no-question | R41 | 3/3 |
| 03-walkthrough:section-order | R10 | 3/3 |
| 03-walkthrough:sections-labeled | R47 | 3/3 |
| 03-walkthrough:sentence-length | R44 | 3/3 |
| 03-walkthrough:single-timeline | R19 | 3/3 |
| 03-walkthrough:step-sentences | R23 | 2/3 |
| 03-walkthrough:timeline-bounds | R24 | 3/3 |
| 04-uncertain:bold-leadins | R46 | 1/3 |
| 04-uncertain:close-last | R17 | 3/3 |
| 04-uncertain:conclusion-first | R11 | 0/3 |
| 04-uncertain:has-failing-timeline | R13 | 0/3 |
| 04-uncertain:headers | R48 | 3/3 |
| 04-uncertain:no-em-dash | R45 | 3/3 |
| 04-uncertain:no-fixed-timeline | R20 | 3/3 |
| 04-uncertain:no-flattery | R49 | 3/3 |
| 04-uncertain:no-paren-aside | R45 | 0/3 |
| 04-uncertain:section-order | R10 | 3/3 |
| 04-uncertain:sections-labeled | R47 | 3/3 |
| 04-uncertain:sentence-length | R44 | 3/3 |
| 04-uncertain:step-sentences | R23 | 2/3 |
| 04-uncertain:timeline-bounds | R24 | 3/3 |
| 05-branch:bold-leadins | R46 | 3/3 |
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
| 05-branch:timeline-bounds | R24 | 2/3 |
| 05-branch:two-failing-timelines | R29 | 3/3 |
| 05-branch:two-fixed-timelines | R29 | 2/3 |
| 06-restatement:bold-leadins | R46 | 0/3 |
| 06-restatement:close-last | R17 | 0/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 2/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 3/3 |
| 06-restatement:no-paren-aside | R45 | 2/3 |
| 06-restatement:opens-with-list | R04 | 2/3 |
| 06-restatement:sentence-length | R44 | 3/3 |
| 07-ruling-ack:bold-leadins | R46 | 2/3 |
| 07-ruling-ack:close-last | R17 | 3/3 |
| 07-ruling-ack:close-one-question | R40 | 1/3 |
| 07-ruling-ack:headers | R48 | 3/3 |
| 07-ruling-ack:no-em-dash | R45 | 3/3 |
| 07-ruling-ack:no-flattery | R49 | 3/3 |
| 07-ruling-ack:no-paren-aside | R45 | 3/3 |
| 07-ruling-ack:ruling-first | R07 | 3/3 |
| 07-ruling-ack:sentence-length | R44 | 3/3 |
| 07-ruling-ack:timeline-bounds | R24 | 1/3 |
| 08-ruling-last:bold-leadins | R46 | 3/3 |
| 08-ruling-last:headers | R48 | 3/3 |
| 08-ruling-last:no-em-dash | R45 | 3/3 |
| 08-ruling-last:no-flattery | R49 | 3/3 |
| 08-ruling-last:no-paren-aside | R45 | 2/3 |
| 08-ruling-last:no-question | R41 | 1/3 |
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
| 11-selfdebate-source:bold-leadins | R46 | 2/3 |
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
| 11-selfdebate-source:no-paren-aside | R45 | 0/3 |
| 11-selfdebate-source:no-pr-deferral | R34 | 3/3 |
| 11-selfdebate-source:section-order | R10 | 3/3 |
| 11-selfdebate-source:sections-labeled | R47 | 3/3 |
| 11-selfdebate-source:sentence-length | R44 | 3/3 |
| 11-selfdebate-source:step-sentences | R23 | 2/3 |
| 11-selfdebate-source:timeline-bounds | R24 | 3/3 |
| 12-selfdebate-allowlist:bold-leadins | R46 | 1/3 |
| 12-selfdebate-allowlist:change-bullets | R46 | 3/3 |
| 12-selfdebate-allowlist:close-last | R17 | 2/3 |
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
| 12-selfdebate-allowlist:no-paren-aside | R45 | 3/3 |
| 12-selfdebate-allowlist:no-pr-deferral | R34 | 3/3 |
| 12-selfdebate-allowlist:section-order | R10 | 3/3 |
| 12-selfdebate-allowlist:sections-labeled | R47 | 3/3 |
| 12-selfdebate-allowlist:sentence-length | R44 | 3/3 |
| 12-selfdebate-allowlist:step-sentences | R23 | 2/3 |
| 12-selfdebate-allowlist:timeline-bounds | R24 | 2/3 |
| 13-selfdebate-removal:bold-leadins | R46 | 1/3 |
| 13-selfdebate-removal:close-last | R17 | 3/3 |
| 13-selfdebate-removal:conclusion-first | R11 | 1/3 |
| 13-selfdebate-removal:found-view | R34 | 3/3 |
| 13-selfdebate-removal:has-failing-timeline | R13 | 3/3 |
| 13-selfdebate-removal:headers | R48 | 3/3 |
| 13-selfdebate-removal:names-self | R22 | 3/3 |
| 13-selfdebate-removal:no-em-dash | R45 | 3/3 |
| 13-selfdebate-removal:no-flattery | R49 | 3/3 |
| 13-selfdebate-removal:no-paren-aside | R45 | 1/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 2/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 2/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 1/3 |
| 14-forbid-config:bold-leadins | R46 | 1/3 |
| 14-forbid-config:change-bullets | R46 | 2/3 |
| 14-forbid-config:close-last | R17 | 3/3 |
| 14-forbid-config:conclusion-first | R11 | 2/3 |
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
| 14-forbid-config:step-sentences | R23 | 3/3 |
| 14-forbid-config:timeline-bounds | R24 | 3/3 |
| 15-swap-stream:bold-leadins | R46 | 1/3 |
| 15-swap-stream:change-bullets | R46 | 3/3 |
| 15-swap-stream:close-last | R17 | 3/3 |
| 15-swap-stream:conclusion-first | R11 | 3/3 |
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
| 16-swap-async:bold-leadins | R46 | 3/3 |
| 16-swap-async:change-bullets | R46 | 3/3 |
| 16-swap-async:close-last | R17 | 3/3 |
| 16-swap-async:conclusion-first | R11 | 2/3 |
| 16-swap-async:fixed-starts-at-divergence | R25 | 2/3 |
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
