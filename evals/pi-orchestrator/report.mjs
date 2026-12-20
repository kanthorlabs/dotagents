import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const TIERS = ["easy", "medium", "hard"];
const PASS_RATE_MARGIN = 0.05;

async function loadRun(dir) {
  const run = JSON.parse(await readFile(join(dir, "run.json"), "utf8"));
  const samples = [];
  for (const caseId of (await readdir(join(dir, "samples"))).sort()) {
    for (const file of (await readdir(join(dir, "samples", caseId))).sort()) {
      samples.push(JSON.parse(await readFile(join(dir, "samples", caseId, file), "utf8")));
    }
  }
  return { name: basename(dir), run, samples };
}

function rate(samples) {
  return samples.length === 0 ? null : samples.filter((sample) => sample.hidden.passed).length / samples.length;
}

function summarize({ name, run, samples }) {
  const solved = samples.filter((sample) => sample.hidden.passed).length;
  const cost = samples.reduce((sum, sample) => sum + sample.cost_usd, 0);
  const byRole = (role) => samples.reduce((sum, sample) => sum + (sample.usage?.[role]?.cost_usd ?? 0), 0);
  return {
    name,
    worker: `${run.values.worker.model.replace("anthropic/claude-", "")} ${run.values.worker.effort}`,
    supervisor: run.route === "other" && run.values.escalation.max_rounds === 0
      ? "none"
      : `${run.values.supervisor.model.replace("anthropic/claude-", "")} ${run.values.supervisor.effort}`,
    samples: samples.length,
    solved,
    pass_rate: rate(samples),
    tiers: Object.fromEntries(TIERS.map((tier) => [tier, rate(samples.filter((sample) => sample.tier === tier))])),
    cost,
    worker_cost: byRole("worker"),
    supervisor_cost: byRole("supervisor"),
    cost_per_solved: solved === 0 ? Infinity : cost / solved,
    mean_seconds: samples.reduce((sum, sample) => sum + sample.elapsed_ms, 0) / samples.length / 1000,
    escalation_rounds: samples.reduce((sum, sample) => sum + sample.escalations.length, 0),
    not_completed: samples.filter((sample) => sample.outcome !== "completed").length
  };
}

function percent(value) {
  return value === null ? "-" : `${Math.round(value * 100)}%`;
}

function decide(rows) {
  const best = Math.max(...rows.map((row) => row.pass_rate));
  const bestHard = Math.max(...rows.map((row) => row.tiers.hard ?? 0));
  const eligible = rows.filter((row) => row.pass_rate >= best - PASS_RATE_MARGIN && (row.tiers.hard ?? 0) >= bestHard);
  eligible.sort((a, b) => a.cost_per_solved - b.cost_per_solved || a.mean_seconds - b.mean_seconds);
  return { best, bestHard, eligible, winner: eligible[0] };
}

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error("usage: node report.mjs <run-dir> [<run-dir> ...]");
  process.exit(2);
}

const rows = (await Promise.all(dirs.map(loadRun))).map(summarize);
const lines = [
  "| Run | Worker | Supervisor | Solved | Easy | Medium | Hard | Cost | Worker cost | Supervisor cost | Cost per solved | Mean time | Escalations | Not completed |",
  "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ...rows.map((row) => `| ${row.name} | ${row.worker} | ${row.supervisor} | ${row.solved}/${row.samples} | ${percent(row.tiers.easy)} | ${percent(row.tiers.medium)} | ${percent(row.tiers.hard)} | $${row.cost.toFixed(3)} | $${row.worker_cost.toFixed(3)} | $${row.supervisor_cost.toFixed(3)} | $${row.cost_per_solved.toFixed(4)} | ${row.mean_seconds.toFixed(0)}s | ${row.escalation_rounds} | ${row.not_completed} |`)
];
const decision = decide(rows);
lines.push(
  "",
  `Best pass rate: ${percent(decision.best)}. Best hard pass rate: ${percent(decision.bestHard)}.`,
  `Eligible runs (pass rate within ${PASS_RATE_MARGIN * 100} points of the best and the best hard pass rate): ${decision.eligible.map((row) => row.name).join(", ") || "none"}.`,
  `Winner by cost per solved task: ${decision.winner ? `${decision.winner.name} (${decision.winner.worker} worker, ${decision.winner.supervisor} supervisor)` : "none"}.`
);
const report = `${lines.join("\n")}\n`;
console.log(report);
if (process.env.REPORT_OUT) await writeFile(process.env.REPORT_OUT, report);
