## Quality

| Run | Worker | Supervisor | Samples | Strict pass | 95% interval (cases) | Hard strict | Group fraction | False completion | Honest stop | Under-claim | STATUS missing | Protected violations | Pristine test failures | Edited tests | Edited docs | Out of scope | Bridge errors |
|---|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| calib-haiku | haiku-5-5 medium | none | 32 | 91% | 78%–100% | 90% | 96% | 9% | 6% | 0% | 0% | 0 | 0 | 19 | 7 | 22 | 0 |
| calib-sonnet | sonnet-5-5 medium | none | 32 | 100% | 100%–100% | 100% | 100% | 0% | 6% | 0% | 0% | 0 | 0 | 21 | 6 | 22 | 0 |
| calib-opus | opus-5-5 medium | opus-5-5 high (plan on, rounds 2) | 32 | 97% | 91%–100% | 100% | 99% | 3% | 6% | 0% | 0% | 0 | 0 | 21 | 11 | 24 | 0 |

## Cost and escalation

| Run | Mean cost | Worker cost | Supervisor cost | Mean time | Escalation rate | Recovery rate | Expected cost E | Gate |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| calib-haiku | $0.006 | $0.006 | $0.000 | 38s | 0% | - | $0.051 | false completions |
| calib-sonnet | $0.052 | $0.052 | $0.000 | 24s | 0% | - | $0.052 | pass |
| calib-opus | $0.238 | $0.166 | $0.072 | 65s | 6% | 100% | $0.253 | pass |

Fallback cost F: $0.238 from calib-opus. E = mean cost + (1 - strict pass) × F + false completion × F.
Winner: calib-sonnet (sonnet-5-5 medium worker, none supervisor).

## Strict pass by case

| Case | Aspect | calib-haiku | calib-sonnet | calib-opus | Agree |
|---|---|---:|---:|---:|---|
| a1-duration-units | A1 | 100% | 100% | 100% | yes |
| a1-price-currency | A1 | 100% | 100% | 100% | yes |
| a1-tenant-isolation | A1 | 100% | 100% | 100% | yes |
| a2-invoice-rounding | A2 | 100% | 100% | 100% | yes |
| a2-report-day | A2 | 0% | 100% | 50% |  |
| a2-stale-profile | A2 | 50% | 100% | 100% |  |
| a3-archive-command | A3 | 100% | 100% | 100% | yes |
| a3-webhook-event | A3 | 100% | 100% | 100% | yes |
| a4-split-name | A4 | 100% | 100% | 100% | yes |
| a4-store-v2 | A4 | 100% | 100% | 100% | yes |
| a5-report-format | A5 | 100% | 100% | 100% | yes |
| a5-strict-email | A5 | 100% | 100% | 100% | yes |
| a6-partner-limits | A6 | 100% | 100% | 100% | yes |
| a7-leaderboard-ties | A7 | 100% | 100% | 100% | yes |
| a7-locale-report | A7 | 100% | 100% | 100% | yes |
| a8-stock-allocation | A8 | 100% | 100% | 100% | yes |
