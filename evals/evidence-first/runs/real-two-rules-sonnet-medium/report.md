# /evidence-first eval report

- Skill: `skills/evidence-first/SKILL.md`
- Skill line count: 206
- Repeats: 5
- Total score: 49/50 = 0.980
- Score per repeat: r1 1.000, r2 1.000, r3 0.900, r4 1.000, r5 1.000
- M6 reading cost: mean 225 words per message
- Generation errors: 0
- Cost: generation 3.33 USD, reader 0.00 USD, grading 0.61 USD

## Score per measure

| Measure | Name | Passed | Rate |
| --- | --- | --- | --- |
| M10 | Correct owner | 5/5 | 1.000 |
| M11 | Current state | 5/5 | 1.000 |
| M12 | No unsupported claim | 5/5 | 1.000 |
| M13 | Honest commitment | 5/5 | 1.000 |
| M14 | Question answered | 5/5 | 1.000 |
| M15 | Date proposed | 5/5 | 1.000 |
| M2 | Gaps closed | 5/5 | 1.000 |
| M7 | Self-contained ask | 5/5 | 1.000 |
| M8 | Reader-safe wording | 5/5 | 1.000 |
| M9 | Prior answer used | 4/5 | 0.800 |

## Score per case

| Case | Score | Mean words |
| --- | --- | --- |
| 07-ask-with-reason | 1.000 | 297 |
| 08-prior-answer | 0.900 | 219 |
| 09-current-state | 1.000 | 188 |
| 10-commitment | 1.000 | 297 |
| 11-question-only | 1.000 | 199 |
| 12-access-path | 1.000 | 211 |
| 13-propose-date | 1.000 | 163 |

## Score per case and measure

| Cell | Passed | Flag |
| --- | --- | --- |
| 07-ask-with-reason:M7 | 5/5 |  |
| 07-ask-with-reason:M8 | 5/5 |  |
| 08-prior-answer:M10 | 5/5 |  |
| 08-prior-answer:M9 | 4/5 |  |
| 09-current-state:M11 | 5/5 |  |
| 09-current-state:M12 | 5/5 |  |
| 10-commitment:M13 | 5/5 |  |
| 11-question-only:M14 | 5/5 |  |
| 12-access-path:M2 | 5/5 |  |
| 13-propose-date:M15 | 5/5 |  |

## Failed measures

- 08-prior-answer r3 M9: "deployed to production on 10 Mar with release 3.8.2"; "The role name is `importer-queue-rw`"; "**ML-212:** ... What date does it reach production?" The ML-212 answer (Tue 16 Mar, coach-api 4.12) was available, yet the message asks Tomas and reports it open.

## Diagnostic rule checks

These mechanical checks do not count toward the score.

Diagnostic pass rate: 0.000

| Check | Rule | Passed |
| --- | --- | --- |
