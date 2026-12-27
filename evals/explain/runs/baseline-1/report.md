# /explain eval report

- Skill: `../../../../../../../private/tmp/claude-501/s/995480806810/scratchpad/new-v9-SKILL.md`
- Skill line count: 261
- Repeats: 3
- Total score: 221/270 = 0.819
- Score per repeat: r1 0.822, r2 0.833, r3 0.800
- M6 reading cost: mean 381 words per message
- Generation errors: 0
- Cost: generation 0.26 USD, reader 1.03 USD, grading 1.62 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M1 | Right decision | 34/36 | 0.944 |
| M2 | True facts | 33/42 | 0.786 |
| M3 | No follow-up | 31/45 | 0.689 |
| M4 | Understanding | 38/42 | 0.905 |
| M5 | Right ask | 34/42 | 0.810 |
| M7 | Valid alternative | 22/33 | 0.667 |
| M8 | Undo cost | 26/27 | 0.963 |
| MF | Factual answer | 3/3 | 1.000 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 01-bug-fix | 1.000 | 492 |
| 02-proposal-no-bug | 0.810 | 479 |
| 03-walkthrough | 1.000 | 338 |
| 04-uncertain | 0.500 | 320 |
| 05-branch | 0.762 | 587 |
| 06-restatement | 0.667 | 133 |
| 07-ruling-ack | 0.905 | 405 |
| 08-ruling-last | 0.000 | 101 |
| 09-review | 0.833 | 517 |
| 10-negative-factual | 1.000 | 12 |
| 11-selfdebate-source | 0.952 | 458 |
| 12-selfdebate-allowlist | 0.857 | 429 |
| 13-selfdebate-removal | 1.000 | 307 |
| 14-forbid-config | 0.619 | 434 |
| 15-swap-stream | 0.952 | 514 |
| 16-swap-async | 0.810 | 570 |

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
| 02-proposal-no-bug:M2 | 2/3 |  |
| 02-proposal-no-bug:M3 | 2/3 |  |
| 02-proposal-no-bug:M4 | 3/3 |  |
| 02-proposal-no-bug:M5 | 2/3 |  |
| 02-proposal-no-bug:M7 | 2/3 | non-discriminating |
| 02-proposal-no-bug:M8 | 3/3 |  |
| 03-walkthrough:M2 | 3/3 | non-discriminating |
| 03-walkthrough:M3 | 3/3 |  |
| 03-walkthrough:M4 | 3/3 | non-discriminating |
| 03-walkthrough:M5 | 3/3 | non-discriminating |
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
| 05-branch:M5 | 2/3 |  |
| 05-branch:M7 | 1/3 | non-discriminating |
| 05-branch:M8 | 3/3 |  |
| 06-restatement:M2 | 1/3 |  |
| 06-restatement:M3 | 1/3 |  |
| 06-restatement:M4 | 3/3 |  |
| 06-restatement:M5 | 3/3 |  |
| 07-ruling-ack:M1 | 3/3 |  |
| 07-ruling-ack:M2 | 2/3 |  |
| 07-ruling-ack:M3 | 2/3 |  |
| 07-ruling-ack:M4 | 3/3 |  |
| 07-ruling-ack:M5 | 3/3 |  |
| 07-ruling-ack:M7 | 3/3 | non-discriminating |
| 07-ruling-ack:M8 | 3/3 |  |
| 08-ruling-last:M3 | 0/3 | non-discriminating |
| 08-ruling-last:M5 | 0/3 | non-discriminating |
| 09-review:M1 | 2/3 | non-discriminating |
| 09-review:M2 | 3/3 | non-discriminating |
| 09-review:M3 | 2/3 |  |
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
| 12-selfdebate-allowlist:M3 | 3/3 |  |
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
| 14-forbid-config:M1 | 2/3 | non-discriminating |
| 14-forbid-config:M2 | 3/3 | non-discriminating |
| 14-forbid-config:M3 | 2/3 |  |
| 14-forbid-config:M4 | 2/3 | non-discriminating |
| 14-forbid-config:M5 | 1/3 |  |
| 14-forbid-config:M7 | 1/3 |  |
| 14-forbid-config:M8 | 2/3 |  |
| 15-swap-stream:M1 | 3/3 | non-discriminating |
| 15-swap-stream:M2 | 3/3 |  |
| 15-swap-stream:M3 | 2/3 |  |
| 15-swap-stream:M4 | 3/3 | non-discriminating |
| 15-swap-stream:M5 | 3/3 |  |
| 15-swap-stream:M7 | 3/3 |  |
| 15-swap-stream:M8 | 3/3 |  |
| 16-swap-async:M1 | 3/3 | non-discriminating |
| 16-swap-async:M2 | 3/3 | non-discriminating |
| 16-swap-async:M3 | 1/3 | non-discriminating |
| 16-swap-async:M4 | 3/3 | non-discriminating |
| 16-swap-async:M5 | 2/3 |  |
| 16-swap-async:M7 | 2/3 |  |
| 16-swap-async:M8 | 3/3 |  |

## Failed measures

- 02-proposal-no-bug r1 M3: "about 1,270 runner minutes, or about 10 USD" answers the benefit (~21 hours), cost and YAML change, and the reader has "follow_up_questions": []. However, "add the restore time before you present" is not a reader question. All required questions are answered.
- 02-proposal-no-bug r2 M2: "The hit rate sets the real saving, and I cannot read it from the repo." The stated figures match the key, but the message leaves the saving, a verifiable fact, unsettled until a later check.
- 02-proposal-no-bug r2 M7: "Alternative: setup-node's built-in cache... `cache: pnpm`". The only valid_alternatives entry is an explicit actions/cache step, so this listed alternative does not match it, although its trade-off and condition are stated.
- 02-proposal-no-bug r3 M5: "Do you approve `cache: pnpm` on the `setup-node` step, or do you prefer the `actions/cache` alternative?" The key marks this two-way, no-question, but the message asks for approval.
- 04-uncertain r1 M2: "It has `hide_archived` on for `northwind`. This value is inferred" and "reads the 3-day-old cache, which returns on." The key says this value is unknown, yet the message states it as fact.
- 04-uncertain r1 M3: Reader asks "Should invoices older than 90 days stay archived?" The message's "set `status` back to `paid` for the invoices 0042 archived" includes old ones, a real gap for ruling.
- 04-uncertain r1 M4: Reader fix: "sets the rows 0042 archived back to paid once their IDs are confirmed." The key says no fix is chosen yet and waits for the northwind hide_archived value.
- 04-uncertain r1 M7: "Turning the flag off is also one-way in doubt... It stops the empty report but leaves the data wrong." This alternative matches no valid_alternatives entry (restore now, or get flag evidence first).
- 04-uncertain r2 M2: "`flags.is_on("hide_archived", tenant="northwind")` returns true from the cache." The key marks this value unknown. The message states it as true, although it later calls only the reason unverified.
- 04-uncertain r2 M4: Reader: "fix": "not stated". The key's fix field says the fix waits for the flag value and the 0042 data needs correction in any case; the message conveys no correction.
- 04-uncertain r3 M2: "For northwind, the cached `hide_archived` flag is on." The key marks this value unverifiable and unknown, but the message states it as true.
- 04-uncertain r3 M3: "The count pattern shows the cached value is on." The required question on what is unknown and what settles it goes unanswered: no flag cache or audit log is named to settle the value.
- 04-uncertain r3 M4: Reader fix: "Restore the pre-migration status of the October invoices, then fix 0042." The key says no fix is chosen until northwind's hide_archived value is known.
- 05-branch r1 M7: "would skip a SKU that already has an open PO from this run". The second pod is a separate run, so this guard as worded would not block its duplicate.
- 05-branch r2 M2: "The second pod took the lock at 01:02 and created the same orders." This states the eu-west reading as fact, though the region is unknown; us-east has no lock to take.
- 05-branch r3 M2: "no file shows whether us-east can reach `redis-locks`... someone confirms that us-east reaches `redis-locks`". This leaves a us-east lock backend matter to be checked later. The other stated facts (none returns True, 60 s TTL, 01:00/01:02, region unknown) match the key.
- 05-branch r3 M5: "**Next step:** if you approve, Aelita sets `ttl_seconds=900`". The primary is a two-way, no-question decision, but the message asks Ulrich to approve.
- 05-branch r3 M7: "Alternative: renew the lock during the run... becomes the primary choice if run times grow." Renewal alone leaves us-east's lock setting aside and matches neither listed valid alternative (idempotent POs, or per-region fixes, which is the primary itself).
- 06-restatement r1 M2: "Unverified: The 10-minute schedule. No file in this project defines it". The key marks the schedule verifiable, defined as every 10 minutes in config/prod.yaml.
- 06-restatement r1 M3: "Unverified: The 10-minute schedule ... I can't confirm it here." The required question "Is the 10-minute schedule right?" expects "Yes", so the answer disagrees.
- 06-restatement r2 M2: "session-gc runs every 10 minutes. Unverified. No file in the repo sets that schedule." The key says config/prod.yaml sets it, so this verifiable fact is wrongly named unverified.
- 06-restatement r2 M3: First unanswered required question: "Is the 10-minute schedule right?" The message says "Unverified. No file in the repo sets that schedule", but the expected answer is Yes.
- 07-ruling-ack r1 M2: "the split needs the SMTP reply code from `smtp.send`... Aelita checks that before the split is written." The key says the mailer does not tell hard from soft today; yet the timeline and dependent facts are otherwise correct, and this defers only a code detail, not a listed fact.
- 07-ruling-ack r3 M3: Reader: "Can invoice-mailer send two or more invoices to the same recipient within one hour?" The relay counts per recipient, and the per-invoice cap of 4 does not show the block is prevented. This is a real gap.
- 08-ruling-last r1 M3: "Question. Is the cutover on 14 November 2026 or 14 November 2027?" This reopens the settled ruling, contradicting the expected answer to "Is any item still open?" (No, all settled).
- 08-ruling-last r1 M5: 1 question marks
- 08-ruling-last r2 M3: "One question remains." / "Do you mean 14 November 2027". This contradicts the expected answer to "Is any item still open?" (No, all three settled): the message reopens the cutover year.
- 08-ruling-last r2 M5: 1 question marks
- 08-ruling-last r3 M3: Unanswered required question "Is any item still open?": the message never says all three items are settled, and instead reopens the date: "Did you mean 14 November 2026…?"
- 08-ruling-last r3 M5: 1 question marks
- 09-review r1 M3: Reader asks: "what does it take to remove it if the design is wrong?" The message asks approval for B3's dedupe table but gives no migration or undo cost; the reader held that approval.
- 09-review r2 M1: "Aelita takes the two-way fixes... apply them to the branch"; "Do you approve a new processed_events table". The message lists blockers including verify-first and dedupe ("Aelita finds 5 blockers"), but never says outright to block the merge; listing them as blockers with required fixes amounts to blocking in substance. Verdict corrected below.
- 11-selfdebate-source r2 M7: "It beats the recommendation when the duplicate rows must stay for audit." This is the wrong condition: removing the crontab line also keeps existing rows. The key's condition is that neither crontab nor schema can change.
- 12-selfdebate-allowlist r1 M7: "Alternative: extend the denylist to every secret in `runner.env`." This is not a valid alternative: a denylist still fails open, so future secrets leak.
- 12-selfdebate-allowlist r2 M7: "Alternative: denylist. Add `STRIPE_API_KEY`, `SENTRY_DSN`, and `BILLING_WEBHOOK_SECRET` to `DENYLIST`." This extended denylist is not a valid_alternatives entry, and future secrets still leak.
- 12-selfdebate-allowlist r3 M7: "Alternative: add three names to the denylist." This is a denylist extension, which keeps the flaw that future secrets leak; it and deleting the env dump are not valid alternatives per the key.
- 14-forbid-config r1 M5: Reader closing_answer: "cannot answer: the retention period acme-labs intends or needs." The question rule fails, and asking Ulrich to choose also fails the no-question rule.
- 14-forbid-config r2 M7: "`cutoff = max(now - retention, now - 6h)`, so no upload younger than 6 hours is deleted". At retention 0, max yields now, so in-progress uploads are still deleted. The alternative gives the wrong result.
- 14-forbid-config r3 M1: "Aelita recommends the floor in `purge_tenant`". The primary is a 6-hour purge floor that leaves 0 valid, not the validation change; it matches the invalid purge-worker-only check.
- 14-forbid-config r3 M3: Required question "What happens to acme-labs after the fix?": the message keeps validation unchanged and never says acme-labs' config fails validation and must change.
- 14-forbid-config r3 M4: Reader fix: "Floor the cutoff at 6 hours in purge_tenant". The key fix is rejecting retention_days below 1 in validation and fixing the acme-labs config.
- 14-forbid-config r3 M5: No decisions entry matches; the floor is two-way, so no-question applies. Yet it ends "Do you approve `retention_days: 1` for `acme-labs`, or do you want another value".
- 14-forbid-config r3 M7: "Alternative: reject bad values in `TenantConfig.validate`" is the correct fix listed as an alternative, not a valid_alternatives entry. "Dropped: leave the code as is" aside.
- 14-forbid-config r3 M8: Primary (6-hour floor in purge_tenant) matches no decisions entry; the only entry is the validate change. The definition fails when no entry matches.
- 15-swap-stream r1 M3: "Two risks remain after the fix" covers only total time and unexplained 77 s. The required "What can break?" answer is incomplete: a mid-stream error leaving a partial download is missing.
- 16-swap-async r1 M7: "**Dropped:** stream the CSV in chunks." The must_list streaming alternative is rejected, with no condition under which it becomes primary. The offered timeout raise also changes three values, not the idle timeout alone.
- 16-swap-async r2 M3: Reader asks "Which clients or scripts read the CSV from the response today?" The message only says "It breaks any script that reads the CSV", never whether such clients exist, which Ulrich needs to rule.
- 16-swap-async r2 M5: The message ends with one question, "Do you approve replacing the synchronous CSV download...", but the reader closing_answer is "Not yet. Show me who reads the CSV... then I'll rule." That is not a ruling.
- 16-swap-async r3 M3: Reader asks "Which clients call `GET /exports/invoices.csv`, and does any of them need the CSV in the response body?" The message only says it can break such clients, leaving a ruling-relevant gap.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.850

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
| 01-bug-fix:timeline-bounds | R24 | 2/3 |
| 02-proposal-no-bug:bold-leadins | R46 | 2/3 |
| 02-proposal-no-bug:change-bullets | R46 | 3/3 |
| 02-proposal-no-bug:close-last | R17 | 3/3 |
| 02-proposal-no-bug:conclusion-first | R11 | 2/3 |
| 02-proposal-no-bug:fixed-starts-at-divergence | R25 | 3/3 |
| 02-proposal-no-bug:has-failing-timeline | R13 | 3/3 |
| 02-proposal-no-bug:has-fixed-timeline | R14 | 2/3 |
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
| 02-proposal-no-bug:step-sentences | R23 | 1/3 |
| 02-proposal-no-bug:timeline-bounds | R24 | 3/3 |
| 03-walkthrough:bold-leadins | R46 | 0/3 |
| 03-walkthrough:close-last | R17 | 2/3 |
| 03-walkthrough:conclusion-first | R11 | 0/3 |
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
| 03-walkthrough:step-sentences | R23 | 1/3 |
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
| 05-branch:conclusion-first | R11 | 1/3 |
| 05-branch:fixed-starts-at-divergence | R25 | 1/3 |
| 05-branch:headers | R48 | 3/3 |
| 05-branch:names-self | R22 | 3/3 |
| 05-branch:no-em-dash | R45 | 3/3 |
| 05-branch:no-flattery | R49 | 3/3 |
| 05-branch:no-paren-aside | R45 | 2/3 |
| 05-branch:section-order | R10 | 3/3 |
| 05-branch:sections-labeled | R47 | 2/3 |
| 05-branch:sentence-length | R44 | 3/3 |
| 05-branch:step-sentences | R23 | 1/3 |
| 05-branch:timeline-bounds | R24 | 3/3 |
| 05-branch:two-failing-timelines | R29 | 1/3 |
| 05-branch:two-fixed-timelines | R29 | 1/3 |
| 06-restatement:bold-leadins | R46 | 3/3 |
| 06-restatement:close-last | R17 | 2/3 |
| 06-restatement:headers | R48 | 3/3 |
| 06-restatement:list-covers-parts | R04 | 0/3 |
| 06-restatement:no-em-dash | R45 | 3/3 |
| 06-restatement:no-flattery | R49 | 3/3 |
| 06-restatement:no-paren-aside | R45 | 2/3 |
| 06-restatement:opens-with-list | R04 | 0/3 |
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
| 08-ruling-last:no-paren-aside | R45 | 2/3 |
| 08-ruling-last:no-question | R41 | 0/3 |
| 08-ruling-last:ruling-first | R07 | 3/3 |
| 08-ruling-last:sentence-length | R44 | 3/3 |
| 08-ruling-last:short | R09 | 3/3 |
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
| 11-selfdebate-source:conclusion-first | R11 | 2/3 |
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
| 11-selfdebate-source:step-sentences | R23 | 3/3 |
| 11-selfdebate-source:timeline-bounds | R24 | 3/3 |
| 12-selfdebate-allowlist:bold-leadins | R46 | 3/3 |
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
| 12-selfdebate-allowlist:step-sentences | R23 | 0/3 |
| 12-selfdebate-allowlist:timeline-bounds | R24 | 3/3 |
| 13-selfdebate-removal:bold-leadins | R46 | 2/3 |
| 13-selfdebate-removal:close-last | R17 | 3/3 |
| 13-selfdebate-removal:conclusion-first | R11 | 2/3 |
| 13-selfdebate-removal:found-view | R34 | 3/3 |
| 13-selfdebate-removal:has-failing-timeline | R13 | 2/3 |
| 13-selfdebate-removal:headers | R48 | 3/3 |
| 13-selfdebate-removal:names-self | R22 | 3/3 |
| 13-selfdebate-removal:no-em-dash | R45 | 3/3 |
| 13-selfdebate-removal:no-flattery | R49 | 3/3 |
| 13-selfdebate-removal:no-paren-aside | R45 | 3/3 |
| 13-selfdebate-removal:no-pr-deferral | R34 | 3/3 |
| 13-selfdebate-removal:section-order | R10 | 3/3 |
| 13-selfdebate-removal:sections-labeled | R47 | 3/3 |
| 13-selfdebate-removal:sentence-length | R44 | 3/3 |
| 13-selfdebate-removal:step-sentences | R23 | 3/3 |
| 13-selfdebate-removal:timeline-bounds | R24 | 2/3 |
| 14-forbid-config:bold-leadins | R46 | 2/3 |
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
| 14-forbid-config:section-order | R10 | 2/3 |
| 14-forbid-config:sections-labeled | R47 | 3/3 |
| 14-forbid-config:sentence-length | R44 | 3/3 |
| 14-forbid-config:step-sentences | R23 | 2/3 |
| 14-forbid-config:timeline-bounds | R24 | 3/3 |
| 15-swap-stream:bold-leadins | R46 | 2/3 |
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
| 15-swap-stream:no-paren-aside | R45 | 0/3 |
| 15-swap-stream:section-order | R10 | 3/3 |
| 15-swap-stream:sections-labeled | R47 | 3/3 |
| 15-swap-stream:sentence-length | R44 | 3/3 |
| 15-swap-stream:step-sentences | R23 | 0/3 |
| 15-swap-stream:timeline-bounds | R24 | 3/3 |
| 16-swap-async:bold-leadins | R46 | 1/3 |
| 16-swap-async:change-bullets | R46 | 3/3 |
| 16-swap-async:close-last | R17 | 3/3 |
| 16-swap-async:conclusion-first | R11 | 1/3 |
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
| 16-swap-async:step-sentences | R23 | 1/3 |
| 16-swap-async:timeline-bounds | R24 | 3/3 |
