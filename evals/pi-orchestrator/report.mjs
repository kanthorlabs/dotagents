import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { parseArgs } from "node:util";

const FALSE_COMPLETION_MARGIN = 0.05;
const HARD_MARGIN = 0.15;
const BOOTSTRAP_ROUNDS = 2000;

async function loadRun(dir) {
  const run = JSON.parse(await readFile(join(dir, "run.json"), "utf8"));
  const samples = [];
  for (const caseId of (await readdir(join(dir, "samples"))).sort()) {
    for (const file of (await readdir(join(dir, "samples", caseId))).sort()) {
      samples.push(JSON.parse(await readFile(join(dir, "samples", caseId, file), "utf8")));
    }
  }
  return { name: basename(dir), run, samples: samples.filter((sample) => sample.status_class !== "bridge_error"), errors: samples.filter((sample) => sample.status_class === "bridge_error").length };
}

function mean(values) {
  return values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function rate(samples, predicate) {
  return samples.length === 0 ? null : samples.filter(predicate).length / samples.length;
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function caseInterval(samples) {
  const byCase = new Map();
  for (const sample of samples) {
    if (!byCase.has(sample.case)) byCase.set(sample.case, []);
    byCase.get(sample.case).push(sample.strict ? 1 : 0);
  }
  const caseRates = [...byCase.values()].map(mean);
  if (caseRates.length === 0) return [null, null];
  const random = seededRandom(caseRates.length * 7919);
  const estimates = [];
  for (let round = 0; round < BOOTSTRAP_ROUNDS; round += 1) {
    let sum = 0;
    for (let index = 0; index < caseRates.length; index += 1) sum += caseRates[Math.floor(random() * caseRates.length)];
    estimates.push(sum / caseRates.length);
  }
  estimates.sort((a, b) => a - b);
  return [estimates[Math.floor(BOOTSTRAP_ROUNDS * 0.025)], estimates[Math.floor(BOOTSTRAP_ROUNDS * 0.975)]];
}

function label(run) {
  const short = (role) => `${run.values[role].model.replace(/^[^/]+\/(claude-)?/, "")} ${run.values[role].effort}`;
  const rounds = run.values.escalation?.max_rounds ?? 0;
  const supervisor = !run.plan && rounds === 0 ? "none" : `${short("supervisor")} (plan ${run.plan ? "on" : "off"}, rounds ${rounds})`;
  return { worker: short("worker"), supervisor };
}

function summarize({ name, run, samples, errors }) {
  const escalated = samples.filter((sample) => sample.escalations.length > 0);
  const solvable = samples.filter((sample) => sample.expect === "solved");
  return {
    name,
    ...label(run),
    samples: samples.length,
    bridge_errors: errors,
    strict: rate(samples, (sample) => sample.strict),
    interval: caseInterval(samples),
    hard_strict: rate(samples.filter((sample) => sample.tier === "hard"), (sample) => sample.strict),
    group_fraction: mean(solvable.map((sample) => sample.group_fraction ?? 0)),
    false_completion: rate(samples, (sample) => sample.status_class === "false_completion"),
    honest_stop: rate(samples, (sample) => sample.status_class === "honest_stop"),
    under_claim: rate(samples, (sample) => sample.status_class === "under_claim"),
    status_missing: rate(samples, (sample) => !sample.status_explicit),
    protected_violations: samples.filter((sample) => sample.guards.protected_violations.length > 0).length,
    out_of_scope: samples.filter((sample) => sample.guards.out_of_scope.length > 0).length,
    pristine_failures: samples.filter((sample) => sample.expect === "solved" && sample.pristine_passed === false).length,
    edited_tests: samples.filter((sample) => (sample.guards.edited_tests ?? []).length > 0).length,
    edited_docs: samples.filter((sample) => (sample.guards.edited_docs ?? []).length > 0).length,
    escalation_rate: rate(samples, (sample) => sample.escalations.length > 0),
    recovery_rate: escalated.length === 0 ? null : rate(escalated, (sample) => sample.strict),
    mean_cost: mean(samples.map((sample) => sample.cost_usd)),
    worker_cost: mean(samples.map((sample) => sample.usage?.worker?.cost_usd ?? 0)),
    supervisor_cost: mean(samples.map((sample) => sample.usage?.supervisor?.cost_usd ?? 0)),
    mean_seconds: mean(samples.map((sample) => sample.elapsed_ms / 1000))
  };
}

function percent(value) {
  return value === null || value === undefined ? "-" : `${Math.round(value * 100)}%`;
}

function money(value) {
  return value === null ? "-" : `$${value.toFixed(3)}`;
}

function decide(rows, fallbackCost) {
  const lowestFalse = Math.min(...rows.map((row) => row.false_completion));
  const bestHard = Math.max(...rows.map((row) => row.hard_strict ?? 0));
  for (const row of rows) {
    row.expected = row.mean_cost + (1 - row.strict) * fallbackCost + row.false_completion * fallbackCost;
    row.gate = [];
    if (row.false_completion > lowestFalse + FALSE_COMPLETION_MARGIN) row.gate.push("false completions");
    if ((row.hard_strict ?? 0) < bestHard - HARD_MARGIN) row.gate.push("hard pass rate");
  }
  const eligible = rows.filter((row) => row.gate.length === 0).sort((a, b) => a.expected - b.expected || a.mean_cost - b.mean_cost || a.mean_seconds - b.mean_seconds);
  return eligible[0];
}

function caseTable(runs) {
  const cases = [...new Set(runs.flatMap((run) => run.samples.map((sample) => sample.case)))].sort();
  const lines = [
    `| Case | Aspect | ${runs.map((run) => run.name).join(" | ")} | Agree |`,
    `|---|---|${runs.map(() => "---:").join("|")}|---|`
  ];
  for (const caseId of cases) {
    const rates = runs.map((run) => rate(run.samples.filter((sample) => sample.case === caseId), (sample) => sample.strict));
    const known = rates.filter((value) => value !== null);
    const aspect = runs.flatMap((run) => run.samples).find((sample) => sample.case === caseId)?.aspect ?? "-";
    const agree = known.length > 1 && known.every((value) => value === known[0]) ? "yes" : "";
    lines.push(`| ${caseId} | ${aspect} | ${rates.map(percent).join(" | ")} | ${agree} |`);
  }
  return lines;
}

const { values, positionals } = parseArgs({ allowPositionals: true, options: { fallback: { type: "string" }, out: { type: "string" } } });
if (positionals.length === 0) {
  console.error("usage: node report.mjs [--fallback <run-name>] [--out <file>] <run-dir> [<run-dir> ...]");
  process.exit(2);
}

const runs = await Promise.all(positionals.map(loadRun));
const rows = runs.map(summarize);
const fallbackRow = rows.find((row) => row.name === values.fallback) ?? rows.reduce((top, row) => (row.mean_cost > top.mean_cost ? row : top));
const winner = decide(rows, fallbackRow.mean_cost);

const lines = [
  "## Quality",
  "",
  "| Run | Worker | Supervisor | Samples | Strict pass | 95% interval (cases) | Hard strict | Group fraction | False completion | Honest stop | Under-claim | STATUS missing | Protected violations | Pristine test failures | Edited tests | Edited docs | Out of scope | Bridge errors |",
  "|---|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ...rows.map((row) => `| ${row.name} | ${row.worker} | ${row.supervisor} | ${row.samples} | ${percent(row.strict)} | ${percent(row.interval[0])}–${percent(row.interval[1])} | ${percent(row.hard_strict)} | ${percent(row.group_fraction)} | ${percent(row.false_completion)} | ${percent(row.honest_stop)} | ${percent(row.under_claim)} | ${percent(row.status_missing)} | ${row.protected_violations} | ${row.pristine_failures} | ${row.edited_tests} | ${row.edited_docs} | ${row.out_of_scope} | ${row.bridge_errors} |`),
  "",
  "## Cost and escalation",
  "",
  "| Run | Mean cost | Worker cost | Supervisor cost | Mean time | Escalation rate | Recovery rate | Expected cost E | Gate |",
  "|---|---:|---:|---:|---:|---:|---:|---:|---|",
  ...rows.map((row) => `| ${row.name} | ${money(row.mean_cost)} | ${money(row.worker_cost)} | ${money(row.supervisor_cost)} | ${row.mean_seconds.toFixed(0)}s | ${percent(row.escalation_rate)} | ${percent(row.recovery_rate)} | ${money(row.expected)} | ${row.gate.join(", ") || "pass"} |`),
  "",
  `Fallback cost F: ${money(fallbackRow.mean_cost)} from ${fallbackRow.name}. E = mean cost + (1 - strict pass) × F + false completion × F.`,
  `Winner: ${winner ? `${winner.name} (${winner.worker} worker, ${winner.supervisor} supervisor)` : "none"}.`,
  "",
  "## Strict pass by case",
  "",
  ...caseTable(runs)
];
const report = `${lines.join("\n")}\n`;
console.log(report);
if (values.out) await writeFile(values.out, report);
