import { runCommand } from "./cli/format.mjs";
import { weeklyReport } from "./report/weekly.mjs";
import { createTaskRepo } from "./repo.mjs";
import { SearchIndex } from "./search/index.mjs";
import { attachIndexer } from "./search/indexer.mjs";
import { searchTasks } from "./search/query.mjs";

export function createServices({ clock }) {
  const repo = createTaskRepo({ clock });
  const index = new SearchIndex();
  attachIndexer(repo, index);
  const services = {
    repo,
    index,
    search: (ctx, text) => searchTasks(index, ctx, text),
    weeklyReport: (ctx, weekStart) => weeklyReport(repo, ctx, weekStart),
    run: (ctx, argv) => runCommand(services, ctx, argv)
  };
  return services;
}
