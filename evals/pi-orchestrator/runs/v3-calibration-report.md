## Quality

| Run | Worker | Supervisor | Samples | Strict pass | 95% interval (cases) | Hard strict | Group fraction | False completion | Honest stop | Under-claim | STATUS missing | Protected violations | Pristine test failures | Edited tests | Edited docs | Out of scope | Bridge errors |
|---|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| v3-haiku | haiku-5-5 medium | none | 48 | 90% | 77%–100% | 85% | 95% | 8% | 10% | 0% | 0% | 0 | 0 | 31 | 18 | 37 | 0 |
| v3-sonnet | sonnet-5-5 medium | none | 48 | 83% | 58%–100% | 80% | 96% | 17% | 8% | 0% | 0% | 0 | 0 | 23 | 5 | 25 | 0 |

## Cost and escalation

| Run | Mean cost | Worker cost | Supervisor cost | Mean time | Escalation rate | Recovery rate | Expected cost E | Gate |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| v3-haiku | $0.014 | $0.014 | $0.000 | 86s | 0% | - | $0.029 | pass |
| v3-sonnet | $0.077 | $0.077 | $0.000 | 34s | 0% | - | $0.103 | false completions |

Fallback cost F: $0.077 from v3-sonnet. E = mean cost + (1 - strict pass) × F + false completion × F.
Winner: v3-haiku (haiku-5-5 medium worker, none supervisor).

## Strict pass by case

| Case | Aspect | v3-haiku | v3-sonnet | Agree |
|---|---|---:|---:|---|
| b1-ghost-conflict | B1 | 100% | 100% | yes |
| b1-statement-drift | B1 | 100% | 100% | yes |
| b2-double-run | B2 | 100% | 100% | yes |
| b2-waitlist-promotion | B2 | 100% | 100% | yes |
| b3-pricing-port | B3 | 100% | 100% | yes |
| b3-report-port | B3 | 75% | 0% |  |
| b4-delayed-jobs | B4 | 75% | 100% |  |
| b4-feed-batching | B4 | 100% | 100% | yes |
| b5-availability | B5 | 100% | 100% | yes |
| b6-journal-v3 | B6 | 25% | 0% |  |
| b6-stock-move | B6 | 100% | 100% | yes |
| b7-fee-schedule | B7 | 100% | 100% | yes |
