export function paginate(items, page, pageSize) {
  const totalPages = Math.floor(items.length / pageSize);
  const start = page * pageSize;
  return { items: items.slice(start, start + pageSize), page, totalPages };
}
