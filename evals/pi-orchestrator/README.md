# pi-orchestrator eval

This suite selects the supervisor and worker models of the pi-orchestrator bridge. The goal: solve the most delegated coding tasks at the lowest cost.

The suite measures models, not a skill prompt. It calls the bridge through MCP, so it does not use `harness/generate.py`.

## Cases

Each case in `cases/<id>/` has these parts:

- `case.json`: the tier and the task text that Claude sends to `delegate`.
- `fixture/`: the project that the worker changes. It has one visible test.
- `hidden/`: the acceptance tests. The worker never sees them.
- `reference/`: a correct solution. It proves that the hidden tests pass.

| Tier | Cases | Route |
|---|---|---|
| easy | `e1-slugify`, `e2-paginate`, `e3-duration` | Worker only |
| medium | `m1-lru`, `m2-csv`, `m3-emitter` | Worker only |
| hard | `h1-free-slots`, `h2-queue`, `h3-inventory` | Supervisor plan, then worker |

The runner sends fixed metric scores for each tier. Only the models change between runs.

A sample passes only when the hidden tests pass after the bridge returns. No model grades the result.

## Measures

- Pass rate, in total and for each tier.
- Cost in total and for each role, from the `usage` field of the bridge result.
- Cost per solved task: the total cost divided by the solved samples.
- Mean time for each sample.
- Escalation rounds, and samples that did not end `completed`.

Pi computes the cost from its price catalog. With a subscription login, the dollar values are estimates. They still rank the configs.

## Decision rule

1. Keep each run with a pass rate within 5 points of the best run.
2. Of those, keep each run with a hard pass rate at least equal to the best hard pass rate.
3. Select the run with the lowest cost per solved task. A tie goes to the lower mean time.

## Stages

1. Worker stage: all 9 cases. The supervisor is `claude-opus-5-5` at `high`, with `max_rounds` 2. Configs: `configs/worker-*.json`.
2. Supervisor stage: the hard cases with the stage 1 worker. Configs: `configs/supervisor-*.json`. The `none` config uses `--route other` and `max_rounds` 0, so no supervisor runs.

## Run

Run the commands from this directory. A run uses real Pi models and costs money.

```
node run.mjs check
node run.mjs run <run-name> --config <config> [--repeats N] [--tiers hard] [--route other] [--pool 3]
node report.mjs runs/<run-a> runs/<run-b>
```

- `check` proves that each hidden test suite fails on the fixture and passes on the reference.
- `run` skips samples that exist, so a stopped run continues where it stopped.
- `runs/<run-name>/samples/<case>/r<n>.json` holds each sample.
