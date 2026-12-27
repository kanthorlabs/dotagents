import json
import os
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SUITE = Path(os.environ["EVAL_SUITE"]).resolve()
CASES = SUITE / os.environ.get("EVAL_CASES", "cases")
BASE = SUITE / f"{CASES.name}-base"
CONFIG = json.loads((SUITE / "suite.json").read_text())
MODEL = os.environ.get("EVAL_MODEL", CONFIG["model"])
EFFORT = os.environ.get("EVAL_EFFORT", CONFIG["effort"])
POOL = 6
BUDGET_USD = "1.00"
TIMEOUT_SECONDS = 900


def command(skill_path, prompt):
    return [
        "claude", "-p", "--safe-mode", "--model", MODEL, "--effort", EFFORT,
        "--no-session-persistence", "--permission-prompts", "none",
        "--tools", CONFIG["tools"], "--output-format", "json",
        "--max-budget-usd", BUDGET_USD,
        "--append-system-prompt-file", str(skill_path), prompt,
    ]


def write_fixture_files(spec_path, workspace):
    if not spec_path.is_file():
        return
    for relative, content in json.loads(spec_path.read_text()).items():
        path = workspace / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)


def generate(skill_path, case_dir, target):
    raw_path = target.with_suffix(".json")
    if target.exists() and raw_path.exists():
        return f"skip {target}"
    prompt = (case_dir / "prompt.md").read_text()
    workspace = Path(tempfile.mkdtemp(prefix=f"{SUITE.name}-eval-"))
    try:
        if BASE.is_dir():
            shutil.copytree(BASE, workspace, dirs_exist_ok=True)
        fixture = case_dir / "fixture"
        if fixture.is_dir():
            shutil.copytree(fixture, workspace, dirs_exist_ok=True)
        write_fixture_files(case_dir / "fixture.json", workspace)
        completed = subprocess.run(
            command(skill_path, prompt), cwd=workspace, capture_output=True, text=True,
            timeout=TIMEOUT_SECONDS, stdin=subprocess.DEVNULL,
        )
    finally:
        shutil.rmtree(workspace, ignore_errors=True)
    try:
        raw = json.loads(completed.stdout)
    except json.JSONDecodeError:
        raw = {"is_error": True, "result": "", "stdout": completed.stdout, "stderr": completed.stderr}
    raw_path.write_text(json.dumps(raw, indent=2))
    if raw.get("is_error") or not raw.get("result"):
        return f"error {target}: {raw.get('subtype')} {completed.stderr[:200]}"
    target.write_text(raw["result"])
    return f"ok {target} {raw.get('total_cost_usd', 0):.3f} USD"


def recorded_path(skill_path):
    if skill_path.is_relative_to(REPO):
        return str(skill_path.relative_to(REPO))
    return skill_path.name


def stop_on_other_settings(run_file):
    if not run_file.exists():
        return
    earlier = json.loads(run_file.read_text())
    if (earlier.get("model"), earlier.get("effort")) != (MODEL, EFFORT):
        sys.exit(f"{run_file} holds a run with {earlier.get('model')}:{earlier.get('effort')}. Use another run name.")


def main():
    skill_path = Path(sys.argv[1]).resolve()
    out_dir = Path(sys.argv[2]).resolve()
    repeats = int(sys.argv[3])
    out_dir.mkdir(parents=True, exist_ok=True)
    stop_on_other_settings(out_dir / "run.json")
    shutil.copyfile(skill_path, out_dir / "skill.md")
    meta = {
        "skill_path": recorded_path(skill_path),
        "skill_lines": len(skill_path.read_text().splitlines()),
        "repeats": repeats,
        "model": MODEL,
        "effort": EFFORT,
    }
    (out_dir / "run.json").write_text(json.dumps(meta, indent=2))
    jobs = []
    for case_dir in sorted(path for path in CASES.iterdir() if path.is_dir()):
        sample_dir = out_dir / "samples" / case_dir.name
        sample_dir.mkdir(parents=True, exist_ok=True)
        for repeat in range(1, repeats + 1):
            jobs.append((case_dir, sample_dir / f"r{repeat}.md"))
    with ThreadPoolExecutor(max_workers=POOL) as pool:
        for line in pool.map(lambda job: generate(skill_path, *job), jobs):
            print(line, flush=True)


if __name__ == "__main__":
    main()
