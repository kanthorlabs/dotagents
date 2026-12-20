# pi-orchestrator eval

This suite selects the supervisor and worker models of the pi-orchestrator bridge. The goal: solve the most delegated coding tasks at the lowest cost.

The suite measures models, not a skill prompt. It calls the bridge through MCP, so it does not use `harness/generate.py`.

## Design

`DESIGN.md` defines the aspects, the cases, the case layout, the guards, the run matrix, and the decision rule.

## Run

Run the commands from this directory. A `run` uses real Pi models and costs money.

```
node run.mjs check [--cases a,b] [--repeats 20]
node run.mjs run <run-name> --config <config> [--repeats N] [--cases a,b] [--tiers medium,hard] [--plan on|off] [--rounds N] [--pool 3]
node report.mjs [--fallback <run-name>] [--out <file>] runs/<run-a> runs/<run-b>
```

- `check` proves that the fixture fails, that both references pass every group and the visible tests, and that the reference result repeats.
- `run` writes the config into the project file of each workspace. `--plan off` sends the hard cases with medium scores, so no supervisor plan runs. `--rounds` sets `escalation.max_rounds`.
- `run` skips samples that exist, so a stopped run continues where it stopped.
- `runs/<run-name>/samples/<case>/r<n>.json` holds each sample with its groups, guards, status class, usage, and cost.
- `report` uses `--fallback` as the cost `F` of the decision rule. Without it, the report uses the run with the highest mean cost.

The `pilot-*` runs use the first case set and an older sample format. The current report does not read them.
