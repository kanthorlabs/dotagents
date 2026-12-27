import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "out"
PROJECTS = Path.home() / ".claude" / "projects"
SINCE = "2026-11-04"
SKILL = "evidence-first"
AUTOMATED_FILE = HERE / "automated.local.txt"
CONTINUED = "This session is being continued from a previous conversation"
NOT_A_PROMPT = ("<local-command", "<system-reminder", "<task-notification", "Caveat:", "[Request interrupted", "Base directory for this skill")
SOURCE_LINK = re.compile(r"slack\.com/archives|atlassian\.net|docs\.google\.com|claude\.ai/\S*artifact")
SLACK_LINK = re.compile(r"slack\.com/archives")
MESSAGE_TOOL = re.compile(r"slack_send_message|slack_schedule_message|Gmail__(create_draft|send_message|reply|forward|update_draft)|addOrEditJiraIssueComment")
INTERNAL_LABEL = re.compile(r"UNVERIFIED|\bVERIFIED\b|[Uu]nread sources|load-bearing")
ARGUMENT_LINE = re.compile(r"^(Usage: `/|`.*` names the task\.)")
TRIVIAL = re.compile(r"^(yes|y|ok|okay|ok go|go|go ahead|approve|approved|agree|agreed|do it|lgtm|continue|proceed|sure|thanks|thank you|yes please|ok do it|next)[.! ]*$", re.I)
MACHINE_INPUT = re.compile(r"^<(command-message|command-name|bash-input|bash-stdout)")
GO_AHEAD_ASK = re.compile(r'(Should|Can|Do you want|Want|Shall) (Aelita|me|I)\b[^?\n]*\?\s*$|Need (a |an |your |the )?["“]?(go|go-ahead|approval|ok|write approval)\b', re.I)
DRAFT_REQUEST = re.compile(r"^\W*(please )?(ok[, ]*)?(yes[, ]*)?(then )?(create|save|make|write|generate)( me)?( a| the| this)?( slack)? draft( message| reply)?s?( now| again| \d)?\W*$", re.I)
ASK_TAIL = 600
ASSISTANT_TAIL = 1500
DRAFT_TAIL = 700
PROMPT_HEAD = 1200


def text_of(content):
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(b.get("text", "") for b in content if isinstance(b, dict) and b.get("type") == "text")
    return ""


def is_skill_load(event):
    return event["kind"] == "tool" and event["name"] == "Skill" and str(event.get("skill", "")).endswith(SKILL)


def read_session(path):
    turns = []
    skill_hash = None
    first_time = ""
    model = None
    current = None
    for line in path.open(errors="replace"):
        try:
            row = json.loads(line)
        except json.JSONDecodeError:
            continue
        if row.get("type") not in ("user", "assistant") or row.get("isSidechain"):
            continue
        first_time = first_time or row.get("timestamp") or ""
        message = row.get("message") or {}
        content = message.get("content")
        if row["type"] == "user":
            text = text_of(content)
            if text.startswith("Base directory for this skill") and SKILL in text[:200]:
                body = [line for line in text.split("\n")[1:] if not ARGUMENT_LINE.match(line)]
                skill_hash = hashlib.md5("\n".join(body).encode()).hexdigest()[:8]
                continue
            if row.get("isMeta") or not text.strip() or text.startswith(NOT_A_PROMPT):
                continue
            if isinstance(content, list) and any(isinstance(b, dict) and b.get("type") == "tool_result" for b in content):
                continue
            prompt = re.sub(r"<system-reminder>.*?</system-reminder>", "", text, flags=re.S).strip()
            if not prompt:
                continue
            current = {"prompt": prompt, "events": []}
            turns.append(current)
            continue
        model = model or message.get("model")
        if current is None or not isinstance(content, list):
            continue
        for block in content:
            if block.get("type") == "text" and block.get("text", "").strip():
                current["events"].append({"kind": "text", "text": block["text"]})
            elif block.get("type") == "tool_use":
                event = {"kind": "tool", "name": block["name"]}
                tool_input = block.get("input") or {}
                if block["name"] == "Skill":
                    event["skill"] = tool_input.get("skill")
                elif MESSAGE_TOOL.search(block["name"]):
                    event["body"] = json.dumps(tool_input, ensure_ascii=False)
                current["events"].append(event)
    return {"sid": path.stem, "project": path.parent.name, "time": first_time, "model": model,
            "skill_hash": skill_hash, "turns": turns}


def load_position(turns):
    for index, turn in enumerate(turns):
        earlier = 0
        for event in turn["events"]:
            if is_skill_load(event):
                return index, earlier
            if event["kind"] == "tool" and event["name"] not in ("Skill", "ToolSearch"):
                earlier += 1
    return None, None


def trigger_turn(turns):
    for index, turn in enumerate(turns):
        sends = any(e["kind"] == "tool" and MESSAGE_TOOL.search(e["name"]) for e in turn["events"])
        if SOURCE_LINK.search(turn["prompt"]) or sends:
            return index
    return None


def mechanical(session):
    turns = session["turns"]
    load_turn, tools_before_load = load_position(turns)
    tools = [e for turn in turns for e in turn["events"] if e["kind"] == "tool"]
    messages = [e for e in tools if MESSAGE_TOOL.search(e["name"])]
    return {
        "sid": session["sid"], "project": session["project"], "time": session["time"], "model": session["model"],
        "version": session["skill_hash"],
        "continued": any(turn["prompt"].startswith(CONTINUED) for turn in turns),
        "loaded": load_turn is not None, "load_turn": load_turn, "tools_before_load": tools_before_load,
        "trigger_turn": trigger_turn(turns),
        "slack_link": any(SLACK_LINK.search(turn["prompt"]) for turn in turns),
        "read_thread": any("slack_read_thread" in e["name"] for e in tools),
        "messages": len(messages),
        "messages_with_internal_label": sum(1 for e in messages if INTERNAL_LABEL.search(e["body"])),
        "turns": len(turns), "tools": len(tools),
    }


def tail(text, size):
    return text if len(text) <= size else "…" + text[-size:]


def follow_ups(session, load_turn):
    items = []
    turns = session["turns"]
    for index in range(load_turn + 1, len(turns)):
        prompt = turns[index]["prompt"]
        if TRIVIAL.match(prompt) or MACHINE_INPUT.match(prompt) or prompt.startswith(CONTINUED):
            continue
        previous = turns[index - 1]["events"]
        said = "\n".join(e["text"] for e in previous if e["kind"] == "text")
        drafts = "\n---\n".join(e["body"] for e in previous if e["kind"] == "tool" and "body" in e)
        items.append({
            "id": f"{session['sid'][:8]}-{index}", "sid": session["sid"], "turn": index,
            "assistant": tail(said, ASSISTANT_TAIL), "drafts": tail(drafts, DRAFT_TAIL),
            "user": prompt[:PROMPT_HEAD],
            "after_go_ahead_ask": bool(GO_AHEAD_ASK.search(said.strip()[-ASK_TAIL:])),
            "draft_request": bool(DRAFT_REQUEST.match(prompt.strip())),
        })
    return items


def stored(name):
    path = OUT / name
    return json.loads(path.read_text()) if path.exists() else []


def automated_prefixes():
    if not AUTOMATED_FILE.exists():
        return ()
    return tuple(line for line in AUTOMATED_FILE.read_text().splitlines() if line)


def main():
    automated = automated_prefixes()
    root = Path(sys.argv[1]) if len(sys.argv) > 1 else PROJECTS
    OUT.mkdir(exist_ok=True)
    rows = []
    items = []
    paths = sorted(root.glob("*/*.jsonl"))
    for path in paths:
        session = read_session(path)
        if not session["turns"] or session["time"] < SINCE or session["turns"][0]["prompt"].startswith(automated):
            continue
        row = mechanical(session)
        row["follow_ups"] = 0
        if row["loaded"]:
            found = follow_ups(session, row["load_turn"])
            row["follow_ups"] = len(found)
            items.extend(found)
        rows.append(row)
    on_disk = {path.stem for path in paths}
    kept_rows = [row for row in stored("sessions.json") if row["sid"] not in on_disk]
    kept_items = [item for item in stored("items.json") if item["sid"] not in on_disk]
    rows += kept_rows
    items += kept_items
    (OUT / "sessions.json").write_text(json.dumps(rows, indent=1))
    (OUT / "items.json").write_text(json.dumps(items, indent=1, ensure_ascii=False))
    print(f"sessions {len(rows)}, loaded {sum(r['loaded'] for r in rows)}, follow-up items {len(items)}, "
          f"kept from deleted transcripts {len(kept_rows)}")


if __name__ == "__main__":
    main()
