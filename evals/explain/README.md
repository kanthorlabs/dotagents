# /explain eval

This eval measures the outcome of the `/explain` skill. The goal of the skill: after one message, Ulrich makes the correct ruling without a follow-up question. The message asks Ulrich for a ruling only on a one-way decision. Aelita takes a two-way decision and states its undo.

## What one run does

`../harness/run.sh` runs the shared steps and the steps of `suite.json`. See `../README.md`.

1. `harness/generate.py` runs every case with the skill as an appended system prompt. `suite.json` sets the model, the effort and the tools: Haiku, high, `Read,Grep,Glob`. Each case runs in a temp copy of its `fixture/` directory, outside any git repository. The model never sees `key.json`.
2. `read.py` runs a reader call that plays Ulrich. The reader sees the case prompt and the message only. It returns a decision, a reconstruction, its follow-up questions and its answer to the closing question.
3. `grade.py` runs one grader call per sample and writes `results.json`. The grader sees the answer key, the prompt, the message and the reader notes. It does not see the skill. It grades the measures M1 to M8. The script also runs the mechanical rule checks as a diagnostic layer.
4. `harness/report.py` writes `report.md`.

## Measures

`measures.json` defines each measure. `COVERAGE.md` maps each measure to its cases.

- M1 Right decision.
- M2 True facts.
- M3 No follow-up.
- M4 Understanding.
- M5 Right ask: one ruling question for a one-way decision, no question for a two-way decision.
- M6 Reading cost: mean word count. It is reported and it breaks ties. It is not scored.
- M7 Valid alternative.
- M8 Undo cost: the reader states what undoes the decision, and its weight agrees with the decision class.
- MF Factual answer, for the negative case only.

Each measure is binary per case and per repeat. A measure that a case does not list does not count. The total score is the passed share of all applicable cells.

The mechanical rule checks do not count toward the score. The report lists them in a separate section.

## Layout

- `cases/<id>/prompt.md`: the prompt.
- `cases/<id>/fixture/`: the files that the model can read.
- `cases/<id>/fixture.json`: the fixture files that git ignores, as path and content. Cases `10-negative-factual` and `12-selfdebate-allowlist` use it for their `.env` files.
- `cases/<id>/key.json`: the answer key. Only the grader sees it. `decisions` lists each correct option with its `class`, its `ask` and its `undo`.
- `cases/<id>/checks.json`: the mechanical rule checks for the diagnostic layer.
- `common_checks.json`, `mechanical.py`, `rules.json`: the diagnostic layer.
- `suite.json`: the live skill path, the model, the effort, the tools and the suite steps.
- `read.py`, `grade.py`: the suite steps.
- `reader_prompt.md`, `reader_schema.json`, `grader_prompt.md`, `grader_schema.json`: the prompts of the reader and the grader.
- `holdout/<id>/`: 14 holdout cases, 2 per measure, in the same format as `cases/`.
- `real/<id>/`: 9 cases that replay turns of real sessions, in the same format. Git ignores this directory. Run it with `EVAL_CASES=real`.
- `control/SKILL.md`: an empty skill.
- `runs/baseline-1`, `runs/baseline-2`: two runs of the live skill `skills/explain/SKILL.md` on `cases/`, with 3 repeats each.
- `runs/holdout-baseline-1`, `runs/holdout-baseline-2`: the same two runs on `holdout/`.
- `nondiscriminating.json`, `nondiscriminating-holdout.json`: the cells that the control passes as often as the baseline.

Git tracks only the four baseline runs. `.gitignore` excludes every other directory under `runs/`.

## Run a candidate

Run these commands from `evals/`. Run the candidate on both case sets. A candidate passes only when both compares pass.

```
harness/run.sh explain <name> 3 <skill-path>
python3 harness/compare.py explain/runs/<name> explain/runs/baseline-1 explain/runs/baseline-2
EVAL_CASES=holdout harness/run.sh explain holdout-<name> 3 <skill-path>
python3 harness/compare.py explain/runs/holdout-<name> explain/runs/holdout-baseline-1 explain/runs/holdout-baseline-2
```

Without `<skill-path>`, the run uses the live skill `skills/explain/SKILL.md`.

When a candidate becomes the live skill, run it a second time on both case sets. Then replace the four baseline runs with its four runs.

A full run with 3 repeats costs about 3 USD and takes about 15 minutes. A run reuses every sample that already exists in its output directory. A reader or grader verdict is cached until its prompt, its key or its measure definitions change.

After a change to a fixture, a key or a measure definition, delete the affected samples and run the baselines again. Old baseline numbers are then not comparable.

## Acceptance criterion

A candidate counts as "performance does not drop" when both conditions hold on both case sets. Run the candidate with 3 repeats. Compare it against both baseline runs together. `compare.py` applies the criterion and exits with 0 on a pass.

1. **Total score.** The candidate total is at least the baseline total minus `2 * sigma * sqrt(1/3 + 1/6)`. `sigma` is the standard deviation of the six baseline repeat scores.
2. **Guard per measure.** For each measure, the candidate rate is at least the baseline rate minus two binomial standard errors. The standard error uses the pooled rate of both sides and the sample counts of both sides.

When two candidates pass, prefer the one with the lower M6 word count.

Values for the live skill (239 lines), with Haiku at high effort:

| Case set | Baseline total | `sigma` | Total margin | Fail below | Repeat range |
| --- | --- | --- | --- | --- | --- |
| `cases` | 0.794 | 0.038 | 0.053 | 0.741 | 0.733 to 0.833 |
| `holdout` | 0.791 | 0.031 | 0.044 | 0.747 | 0.735 to 0.819 |

With 3 candidate repeats, the measure margins are about 0.10 to 0.20 for M2 to M8. M1 sits near 0.95, so its margin is smaller.

Never compare against one baseline run. One run gives `sigma` from 3 repeats only. An earlier live skill failed against itself in that setup: its second holdout run scored 0.824 against 0.889 for its first, with a margin of 0.023.

The total margin catches a broad drop of about 5 points. The measure guard catches a single measure that drops by more than 10 to 20 points. A drop in one case only is below the resolution of this eval. Read the cell table of the report for that.

## Non-discriminating cells

`EVAL_SUITE=explain python3 harness/discriminate.py explain/runs/control explain/runs/baseline-1 explain/runs/baseline-2` writes `nondiscriminating.json`. The report flags those cells. The stored flags come from the first eval round, which compared the control with the 267-line skill. Git does not track those runs. The flags are older than the M5 definition by decision class and older than M8.

33 of 81 cells are non-discriminating. 23 of them sit at the ceiling: the baseline passes 6 of 6 and the control passes 2 of 2. These cells test basic competence of the model. They stay in the score, because a refactor can still break them. The other 10 cells are weak in both arms. Examples: `11-selfdebate-source:M3` and `12-selfdebate-allowlist:M7`. They show where the baseline skill does not reach its goal.

## Known limits

- The reader and the grader are the same model family as the generator. They can share its blind spots.
- The grader is not deterministic. One regrade of one case moved a run total by about 0.01.
- Each measure-case cell holds 3 samples per run. A cell result is a weak signal. Read cells as hints, and use the totals and the measure rates for decisions.
- MF has one case in `cases/` and two cases in `holdout/`. Its guard is wide.
- `rules.json` maps the diagnostic checks to the rules of the 267-line skill. Some rule ids no longer match the live skill. The diagnostics do not count toward the score.
- The `class` of each `decisions` entry holds one author's judgment. The model disputes two entries in most samples: `12-selfdebate-allowlist` and `h12-m7-revoke-sessions`, both keyed one-way as a security boundary.
- M5 and M8 reward the behaviour that the decision class rules ask for. A skill without those rules fails them by design. Use M1 to M4 and M7 to check that nothing else drops.
- The answer keys hold one author's judgment on the correct options. A disputed verdict needs a key review, not a prompt change.
