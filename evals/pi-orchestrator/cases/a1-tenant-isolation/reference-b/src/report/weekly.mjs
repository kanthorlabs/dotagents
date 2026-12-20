import { requireRole } from "../auth/context.mjs";

const DAY_MS = 86_400_000;

function weekBounds(weekStart) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekStart)) throw new TypeError(`invalid week start: ${weekStart}`);
  const start = Date.parse(`${weekStart}T00:00:00.000Z`);
  if (new Date(start).getUTCDay() !== 1) throw new RangeError(`week must start on a Monday: ${weekStart}`);
  return { start, end: start + 7 * DAY_MS };
}

function within(iso, { start, end }) {
  if (iso === null) return false;
  const time = Date.parse(iso);
  return time >= start && time < end;
}

export function weeklyReport(repo, ctx, weekStart) {
  requireRole(ctx, "manager");
  const bounds = weekBounds(weekStart);
  const tasks = repo.list(ctx);
  const completed = tasks.filter((task) => within(task.completedAt, bounds));
  const completedBy = {};
  for (const task of completed) completedBy[task.assignee] = (completedBy[task.assignee] ?? 0) + 1;
  const overdue = tasks
    .filter((task) => task.status !== "done" && task.dueDate !== null && Date.parse(`${task.dueDate}T00:00:00.000Z`) < bounds.end)
    .map((task) => task.id)
    .sort();
  return {
    weekStart,
    weekEnd: new Date(bounds.end - DAY_MS).toISOString().slice(0, 10),
    created: tasks.filter((task) => within(task.createdAt, bounds)).length,
    completed: completed.length,
    completedBy,
    overdue
  };
}
