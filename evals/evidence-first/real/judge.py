import hashlib
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "harness"))

from claude_call import structured_call

OUT = HERE / "out"
CACHE = OUT / "judge-cache"
BATCH = 24
POOL = 6
BUDGET_USD = "1.00"
ATTEMPTS = 2
PROMPT = (HERE / "judge_prompt.md").read_text()
SCHEMA = (HERE / "judge_schema.json").read_text()


def item_key(item):
    shown = json.dumps([item[key] for key in ("id", "assistant", "drafts", "user")], ensure_ascii=False)
    return hashlib.sha256((shown + PROMPT + SCHEMA).encode()).hexdigest()[:20]


def cached(item):
    path = CACHE / f"{item_key(item)}.json"
    return json.loads(path.read_text()) if path.exists() else None


def judge(batch):
    shown = [{key: item[key] for key in ("id", "assistant", "drafts", "user")} for item in batch]
    prompt = PROMPT.replace("{{ITEMS}}", json.dumps(shown, indent=1, ensure_ascii=False))
    by_id = {item["id"]: item for item in batch}
    cost = 0.0
    verdicts = {}
    for _ in range(ATTEMPTS):
        raw = structured_call(prompt, SCHEMA, BUDGET_USD)
        cost += raw.get("total_cost_usd", 0) or 0
        found = (raw.get("structured_output") or {}).get("verdicts", [])
        verdicts.update({v["id"]: v for v in found if v["id"] in by_id})
        if len(verdicts) == len(by_id):
            break
    for item_id, verdict in verdicts.items():
        (CACHE / f"{item_key(by_id[item_id])}.json").write_text(json.dumps(verdict, ensure_ascii=False))
    return {"cost_usd": cost, "verdicts": list(verdicts.values()), "missing": sorted(set(by_id) - set(verdicts))}


def main():
    items = json.loads((OUT / "items.json").read_text())
    CACHE.mkdir(parents=True, exist_ok=True)
    known = [verdict for verdict in map(cached, items) if verdict]
    known_ids = {verdict["id"] for verdict in known}
    todo = [item for item in items if item["id"] not in known_ids]
    batches = [todo[start:start + BATCH] for start in range(0, len(todo), BATCH)]
    with ThreadPoolExecutor(max_workers=POOL) as pool:
        records = list(pool.map(judge, batches))
    verdicts = known + [v for record in records for v in record["verdicts"]]
    missing = [m for record in records for m in record["missing"]]
    cost = round(sum(record["cost_usd"] for record in records), 4)
    (OUT / "verdicts.json").write_text(json.dumps({"cost_usd": cost, "missing": missing, "verdicts": verdicts}, indent=1, ensure_ascii=False))
    print(f"judged {len(verdicts)}/{len(items)} items, from cache {len(known)}, missing {len(missing)}, new cost {cost} USD")


if __name__ == "__main__":
    main()
