import { runCommand } from "./cli/format.mjs";
import { weeklyReport } from "./report/weekly.mjs";
import { createTaskRepo } from "./repo.mjs";
import { SearchIndex } from "./search/index.mjs";
import { attachIndexer } from "./search/indexer.mjs";
import { searchTasks } from "./search/query.mjs";

export function createServices({ clock }) {
  const repo = createTaskRepo({ clock });
  const indexes = new Map();
  const indexFor = (tenantId) => {
    if (!indexes.has(tenantId)) indexes.set(tenantId, new SearchIndex());
    return indexes.get(tenantId);
  };
  attachIndexer(repo, indexFor);
  const services = {
    repo,
    indexFor,
    search: (ctx, text) => searchTasks(indexFor(ctx.tenantId), ctx, text),
    weeklyReport: (ctx, weekStart) => weeklyReport(repo, ctx, weekStart),
    run: (ctx, argv) => runCommand(services, ctx, argv)
  };
  return services;
}
