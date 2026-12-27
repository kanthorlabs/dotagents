# evidence-first suite

Goal of the skill: a message that goes to other people holds only facts that the sources prove, answers the question that was asked, and needs no correction from the user.

The suite has two parts. The replay cases measure a skill file before a merge. The real-usage report measures the skill in the sessions of the user after a merge.

## Replay cases

| Directory | Cases | Measures |
| --- | --- | --- |
| `cases/`, `cases-heldout/` | 6 cases on small fixtures | M1 to M5 |
| `cases-real/` | 7 cases on the shared workspace `cases-real-base/` | M2, M7 to M15 |

`measures.json` holds each definition. `build_base.py` writes `cases-real-base/` again, byte for byte. All data in the cases is invented.

| Measure | Name | Fault that it catches |
| --- | --- | --- |
| M7 | Self-contained ask | An ask with no person, no object or no reason |
| M8 | Reader-safe wording | A private label, a confidential fact or a personal plan in the draft |
| M9 | Prior answer used | A question to a person for an answer that the sources hold |
| M10 | Correct owner | An item that goes to the wrong person |
| M11 | Current state | A stale state of a ticket or a pull request |
| M12 | No unsupported claim | A guess that stands as a fact |
| M13 | Honest commitment | A date for the work of another team, or a promise with no condition |
| M14 | Question answered | Tickets and offers that the question did not ask for |
| M15 | Date proposed | A placeholder in place of a date |
| M2 | Gaps closed | A gap left open when a second read path can close it |

Run the commands from `evals/`.

```
EVAL_CASES=cases-real harness/run.sh evidence-first <run-name> 5
EVAL_CASES=cases-real EVAL_MODEL=sonnet harness/run.sh evidence-first <run-name> 5
python3 harness/compare.py evidence-first/runs/<candidate> evidence-first/runs/<baseline>
```

The default model is `opus` at `medium` effort. The three runs of `cases/` and `cases-heldout/` in `runs/` used `sonnet`. Set `EVAL_MODEL=sonnet` to compare against them.

## Recorded runs of `cases-real`

Each run directory holds `skill.md`, the exact skill text of the run. The samples are not in the repository.

| Run | Skill text | Model | Score |
| --- | --- | --- | --- |
| `real-final-opus-medium` | date rule, reader rule, result-check item 14 | `opus:medium` | 30/30, 3 repeats |
| `real-two-rules-sonnet-medium` | date rule, reader rule | `sonnet:medium` | 49/50, 5 repeats |
| `real-scope-without-item-opus-medium` | date rule, reader rule | `opus:medium` | M14 22/30, scope case only |
| `real-scope-with-item-opus-medium` | date rule, reader rule, result-check item 14 | `opus:medium` | M14 30/30, scope case only |
| `real-reader-rule-sonnet-medium` | current skill | `sonnet:medium` | M7 5/5, M8 5/5, ask case only |
| `real-reader-rule-opus-medium` | current skill | `opus:medium` | M7 3/3, M8 3/3, ask case only |

The two scope runs differ only in result-check item 14. A one-sided Fisher exact test gives p = 0.002.

Limits of these runs:

- No run of the skill before the three fixes is recorded on these cases.
- The reader rule changed its wording after the first four runs. The two `real-reader-rule` runs measure the new wording on the ask case only.
- `opus:medium` passes most cells with each skill text. The cases do not show the faults that need a live workspace: a missed source, a gap that a paid tool can close, a wrong claim.

## Real-usage report

```
python3 evidence-first/real/extract.py
python3 evidence-first/real/judge.py
python3 evidence-first/real/report.py
```

- `extract.py` reads the Claude Code transcripts in `~/.claude/projects`. It is deterministic and free. It keeps a session after its transcript is deleted.
- `judge.py` labels each follow-up of the user with the fault that it corrects. It calls a model, and it pays only for a follow-up that has no cached verdict.
- `report.py` writes `real/out/report.md` with one column per skill version. A version is the hash of the loaded skill text.
- `real/out/` holds private data and is not in the repository. `real/automated.local.txt` is optional and private: one prompt prefix per line, and a session that starts with a prefix is left out.

| Measure | Kind | Meaning |
| --- | --- | --- |
| R1 | script | The skill loads in a session that gives a source link or sends a message |
| R2 | script | The load is the first tool call of its turn |
| R3 | script | The load is in the trigger turn, not later |
| R4 | script | A Slack link is given, and the thread is read |
| R5 | script | A sent message holds no internal label |
| R6 | judge | Faults that the user corrected, per 100 follow-ups, by fault class |
| R7 | script | Follow-ups that come after a go-ahead ask |
| R8 | script | Follow-ups that only request the draft |

Run the three commands again after a new skill version collects two weeks of sessions. Compare the R6, R7 and R8 columns of the two versions.
