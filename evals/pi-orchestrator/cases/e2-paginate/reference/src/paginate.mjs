export function paginate(items, page, pageSize) {
  if (!Number.isInteger(page) || page < 1) throw new RangeError("page");
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new RangeError("pageSize");
  const start = (page - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), page, pageSize, totalPages: Math.ceil(items.length / pageSize) };
}
