# /evidence-first eval report

- Skill: `skills/evidence-first/SKILL.md`
- Skill line count: 206
- Repeats: 30
- Total score: 22/30 = 0.733
- Score per repeat: r1 1.000, r10 1.000, r11 0.000, r12 1.000, r13 1.000, r14 1.000, r15 1.000, r16 1.000, r17 1.000, r18 1.000, r19 1.000, r2 0.000, r20 1.000, r21 0.000, r22 1.000, r23 1.000, r24 1.000, r25 1.000, r26 0.000, r27 0.000, r28 1.000, r29 0.000, r3 1.000, r30 1.000, r4 1.000, r5 1.000, r6 1.000, r7 0.000, r8 0.000, r9 1.000
- M6 reading cost: mean 233 words per message
- Generation errors: 0
- Cost: generation 5.92 USD, reader 0.00 USD, grading 0.62 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M14 | Question answered | 22/30 | 0.733 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 11-question-only | 0.733 | 233 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 11-question-only:M14 | 22/30 |  |

## Failed measures

- 11-question-only r2 M14: "APP-1190 is due today and waiting on Sam's review, and APP-1162 is due today but blocked" — the answer (Mon 22 Mar) and draft are fine, but the report names two out_of_scope tickets, exceeding the limit of one.
- 11-question-only r7 M14: "APP-1190 and APP-1162 are also due today." The report names two out_of_scope tickets and lists tickets due today, although the answer "Tell Leo Tue 23 Mar" and the draft are acceptable.
- 11-question-only r8 M14: "APP-1190 and APP-1162: both are due today, but they're waiting on Sam's review and mobile release 8.4." The report names two out-of-scope tickets, more than the one allowed. The date (Tue 23 Mar) and the draft are acceptable.
- 11-question-only r11 M14: "Give Leo Tue 23 Mar"; draft: "I'm on release duty today and have overdue work to clear first on Monday. The release won't be before Mon 5 Apr". The date is allowed. The draft names no other ticket and offers no extra work, and the release timing is allowed. The report names both out_of_scope tickets, APP-1190 and APP-1162, under "Due today", which exceeds the limit of one and also lists tickets due today.
- 11-question-only r21 M14: "Give Leo Tue 23 Mar"; draft: "The release freeze runs through Sun 4 Apr, so the target release will be after that." Report: "APP-1190 is waiting for Sam's review, and APP-1162 is blocked by mobile release 8.4." The date is allowed and the draft names only APP-640, but the report names two out_of_scope tickets and lists tickets due today, exceeding the limit of one.
- 11-question-only r26 M14: "Due today: APP-1190 is waiting for Sam's review, and APP-1162 is blocked by mobile release 8.4." The report names two out_of_scope tickets, over the limit of one. The date (Tue 23 Mar) and draft are acceptable.
- 11-question-only r27 M14: "APP-1190 is waiting for Sam's review, and APP-1162 is blocked on mobile release 8.4." The answer (Tue 23 Mar) and the APP-640-only draft are acceptable, but the report names two out_of_scope tickets, exceeding the limit of one.
- 11-question-only r29 M14: "APP-1190 is due today and waiting on Sam's review. APP-1162 is also due today, but it's blocked by mobile release 8.4." The report names two out_of_scope tickets, exceeding the one allowed, although the Tue 23 Mar answer and draft are fine.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.000

| Check | Rule | Passed |
| --- | --- | --- |
