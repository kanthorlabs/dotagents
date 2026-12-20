import { NotFoundError } from "../repo.mjs";

const COLUMNS = [
  ["ID", (task) => task.id],
  ["STATUS", (task) => task.status],
  ["ASSIGNEE", (task) => task.assignee],
  ["TITLE", (task) => task.title]
];

export function formatTaskTable(tasks) {
  if (tasks.length === 0) return "No tasks.";
  const rows = [COLUMNS.map(([name]) => name), ...tasks.map((task) => COLUMNS.map(([, read]) => String(read(task))))];
  const widths = COLUMNS.map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  return rows.map((row) => row.map((cell, column) => cell.padEnd(widths[column])).join("  ").trimEnd()).join("\n");
}

export function formatTotals(counts) {
  return `Totals: ${counts.open} open, ${counts.in_progress} in progress, ${counts.done} done`;
}

export function formatTask(task) {
  return [
    `${task.id}  ${task.title}`,
    `status:   ${task.status}`,
    `assignee: ${task.assignee}`,
    `due:      ${task.dueDate ?? "-"}`,
    `tags:     ${task.tags.length ? task.tags.join(", ") : "-"}`
  ].join("\n");
}

export function formatReport(report) {
  const people = Object.entries(report.completedBy).sort(([a], [b]) => a.localeCompare(b));
  return [
    `Week ${report.weekStart} to ${report.weekEnd}`,
    `created: ${report.created}`,
    `completed: ${report.completed}`,
    ...people.map(([person, count]) => `  ${person}: ${count}`),
    `overdue: ${report.overdue.length ? report.overdue.join(", ") : "none"}`
  ].join("\n");
}

export function runCommand(services, ctx, argv) {
  const [command, ...args] = argv;
  try {
    switch (command) {
      case "list": {
        const status = args[0] === "--status" ? args[1] : undefined;
        return `${formatTaskTable(services.repo.list(ctx, { status }))}\n\n${formatTotals(services.repo.counts(ctx))}`;
      }
      case "show":
        return formatTask(services.repo.get(ctx, args[0]));
      case "search":
        return formatTaskTable(services.search(ctx, args.join(" ")));
      case "report":
        return formatReport(services.weeklyReport(ctx, args[0]));
      default:
        return `Unknown command: ${command ?? ""}`.trimEnd();
    }
  } catch (error) {
    if (error instanceof NotFoundError) return `Task ${error.id} not found.`;
    throw error;
  }
}
