---
name: pi-orchestration
description: Use when Claude Code must delegate coding implementation to Pi, ask Pi to modify a project, or orchestrate Pi worker tasks.
version: 0.4.0
---

# Pi orchestration

Keep Claude Code as the orchestrator. Delegate implementation, tests, and corrections to Pi.

Pi runs two roles. The config files select the model and effort of each role:

- The supervisor plans `hard` tasks and unblocks the worker. It has read-only tools.
- The worker implements the task and runs the first validation.

The bridge reads `<cwd>/.pi/orchestrator.local.json`, then `~/.pi/agent/orchestrator.json`, then the built-in default. The project file has the highest priority. Do not pass model names to the bridge.

## Handoff contract

Send one self-contained task packet through `mcp__plugin_pi-orchestrator_pi__delegate`.

Include these fields in the packet:

- Objective
- Relevant context and paths
- Acceptance criteria
- Constraints and preserved behavior
- Required validation

Pass the absolute project directory as `cwd`.

## Internal classification

After context inspection, score every metric from `0` through `2`.

Start every metric at `1`. Lower a score to `0` only when explicit evidence proves the zero anchor.

| Metric | 0 | 1 | 2 |
|---|---|---|---|
| `reasoning_depth` | Mechanical | Normal design or debugging | Multiple hypotheses, algorithms, or invariants |
| `system_span` | One local unit | One subsystem | Multiple subsystems, contracts, or repositories |
| `uncertainty` | Clear | Some discovery | Cause, requirements, or solution unclear |
| `impact_risk` | Local and reversible | Public behavior or compatibility | Security, data, migration, concurrency, or irreversible impact |
| `verification_complexity` | One deterministic check | Multiple or integration checks | E2E, performance, nondeterminism, or missing infrastructure |

Send every metric as `{ "score": N, "evidence": "specific evidence" }`.

Give every score specific evidence. For each zero, give at least five words that prove the zero anchor.

Send `inspection` with all inspected paths, a `self_contained` flag, and evidence for the context basis.

If the task is not self-contained, inspect at least one path. Never claim self-containment only to avoid inspection.

The bridge rejects bare numbers, weak zero evidence, duplicate paths, and uninspected non-self-contained tasks.

The bridge selects `hard` when the total reaches `6`. The bridge also selects `hard` for any approved override:

- `impact_risk` equals `2`.
- `reasoning_depth` and `uncertainty` both equal `2`.
- `system_span` and `verification_complexity` both equal `2`.

For a `hard` task, the supervisor writes a plan before the worker starts. Every other task goes directly to the worker.

If the worker reports `blocked` or `failed`, the bridge sends the report to the supervisor. The guidance goes back to the same worker session. The bridge repeats this up to `escalation.max_rounds` times.

## Result contract

Wait for `agent_settled`, which the bridge enforces. Do not treat prompt acceptance as task completion.

Inspect these result fields:

- `outcome`, `role`, and `kind`
- `routing.metrics`
- `routing.inspection`
- `roles` and `config.sources`
- `plan`
- `escalations`
- `usage`
- `response`
- `tools`
- `interaction_requests`
- `extension_errors`
- `task_id`

Use `follow_up` with the same `task_id` for answers, defects, or missing validation. The Pi session retains its full context.

Send `role: "supervisor"` to ask the supervisor a question. The default role is `worker`.

If the plan returns `blocked`, the worker did not start. Answer the plan questions with `role: "supervisor"`. Then send `follow_up` to the worker. The worker starts with the task, the latest plan, and the note.

Use `abort` for obsolete work. Use `close` only after independent verification finishes.

## Orchestrator checks

Inspect the workspace after each Pi run. Compare the diff against the acceptance criteria.

Run independent validation when practical. Never claim that Pi succeeded from its report alone.

If the result is still `blocked` after escalation, read the supervisor guidance in `escalations`. Resolve the listed questions or escalate them to the user. If Pi reports `failed`, preserve the error and decide the next action.

Do not implement the delegated task in parallel with Pi. Parallel edits can collide in one working tree.
