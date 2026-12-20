const FILTER_KEYS = new Set(["status", "assignee", "tag"]);

export function parseQuery(text) {
  const terms = [];
  const filters = {};
  for (const part of text.trim().split(/\s+/).filter(Boolean)) {
    const separator = part.indexOf(":");
    const key = separator > 0 ? part.slice(0, separator) : null;
    if (key && FILTER_KEYS.has(key)) filters[key] = part.slice(separator + 1);
    else terms.push(part);
  }
  return { terms, filters };
}

export function searchTasks(index, ctx, text) {
  const { terms, filters } = parseQuery(text);
  const assignee = filters.assignee === "me" ? ctx.userId : filters.assignee;
  return index
    .match(terms)
    .filter((document) => document.tenantId === ctx.tenantId)
    .filter((document) => filters.status === undefined || document.status === filters.status)
    .filter((document) => assignee === undefined || document.assignee === assignee)
    .filter((document) => filters.tag === undefined || document.tags.includes(filters.tag))
    .sort((a, b) => a.id.localeCompare(b.id));
}
