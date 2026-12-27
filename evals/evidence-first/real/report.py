import json
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "out"
NOT_A_FAULT = ("none", "new_fact")
EXAMPLES = 6


def rate(part, whole):
    return f"{part}/{whole} = {part / whole:.0%}" if whole else "n/a"


def trigger_lines(rows):
    fresh = [r for r in rows if not r["continued"]]
    triggered = [r for r in fresh if r["trigger_turn"] is not None]
    loaded = [r for r in rows if r["loaded"]]
    on_trigger = [r for r in loaded if r["trigger_turn"] is not None]
    linked = [r for r in loaded if r["slack_link"]]
    messages = sum(r["messages"] for r in loaded)
    return [
        "## Mechanical measures", "",
        "| Measure | Value |", "| --- | --- |",
        f"| Interactive sessions | {len(rows)} |",
        f"| Sessions that loaded the skill | {len(loaded)} |",
        f"| R1 Load on trigger (source link in a prompt, or a message tool call) | {rate(sum(r['loaded'] for r in triggered), len(triggered))} |",
        f"| R2 Load is the first tool call of its turn | {rate(sum(r['tools_before_load'] == 0 for r in loaded), len(loaded))} |",
        f"| R3 Load in the trigger turn, not later | {rate(sum(r['load_turn'] <= r['trigger_turn'] for r in on_trigger), len(on_trigger))} |",
        f"| R4 Slack link given, thread read | {rate(sum(r['read_thread'] for r in linked), len(linked))} |",
        f"| R5 Sent messages without internal labels | {rate(messages - sum(r['messages_with_internal_label'] for r in loaded), messages)} |",
        "",
    ]


def fault_lines(rows, items, verdicts):
    label_of = {v["id"]: v["label"] for v in verdicts}
    quote_of = {v["id"]: v["quote"] for v in verdicts}
    days = defaultdict(list)
    for r in rows:
        days[r["version"]].append(r["time"][:10])
    version_of = {r["sid"]: f"{r['version']} ({min(days[r['version']])} to {max(days[r['version']])})" for r in rows}
    judged = [item for item in items if item["id"] in label_of]
    per_version = defaultdict(Counter)
    sessions_with_fault = defaultdict(set)
    sessions = defaultdict(set)
    for item in judged:
        version = version_of[item["sid"]]
        label = label_of[item["id"]]
        per_version[version][label] += 1
        sessions[version].add(item["sid"])
        if label not in NOT_A_FAULT:
            sessions_with_fault[version].add(item["sid"])
    main_versions = [v for v, _ in Counter(version_of[i["sid"]] for i in judged).most_common() if len(sessions[v]) >= 20]
    labels = [label for label, _ in sum(per_version.values(), Counter()).most_common() if label not in NOT_A_FAULT]
    lines = ["## R6 Faults that Ulrich corrected (judged)", "",
             "| Skill version | Sessions with follow-ups | Follow-ups | Faults | Faults per 100 follow-ups | Sessions with a fault |",
             "| --- | --- | --- | --- | --- | --- |"]
    for version in main_versions:
        counts = per_version[version]
        total = sum(counts.values())
        faults = total - sum(counts[label] for label in NOT_A_FAULT)
        lines.append(f"| {version} | {len(sessions[version])} | {total} | {faults} | {100 * faults / total:.1f} | "
                     f"{rate(len(sessions_with_fault[version]), len(sessions[version]))} |")
    lines += ["", "| Skill version | R7 Follow-ups that come after a go-ahead ask | R8 Follow-ups that only request the draft |", "| --- | --- | --- |"]
    for version in main_versions:
        mine = [item for item in items if version_of[item["sid"]] == version]
        lines.append(f"| {version} | {rate(sum(i['after_go_ahead_ask'] for i in mine), len(mine))} | "
                     f"{rate(sum(i['draft_request'] for i in mine), len(mine))} |")
    lines += ["", "| Fault | " + " | ".join(main_versions) + " | All |", "| --- |" + " --- |" * (len(main_versions) + 1)]
    for label in labels:
        cells = [f"{per_version[v][label]} ({100 * per_version[v][label] / sum(per_version[v].values()):.1f}/100)" for v in main_versions]
        lines.append(f"| {label} | " + " | ".join(cells) + f" | {sum(c[label] for c in per_version.values())} |")
    lines += ["", "## Examples", ""]
    for label in labels:
        lines.append(f"### {label}")
        shown = [item for item in judged if label_of[item["id"]] == label][-EXAMPLES:]
        lines += [f"- `{item['id']}` {quote_of[item['id']]!r}" for item in shown]
        lines.append("")
    return lines


def main():
    rows = json.loads((OUT / "sessions.json").read_text())
    items = json.loads((OUT / "items.json").read_text())
    verdicts = json.loads((OUT / "verdicts.json").read_text())
    lines = ["# /evidence-first real-usage report", ""] + trigger_lines(rows) + fault_lines(rows, items, verdicts["verdicts"])
    (OUT / "report.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines[:16]))


if __name__ == "__main__":
    main()
