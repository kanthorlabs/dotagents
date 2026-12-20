function requirePositiveInteger(value, name) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) {
    throw new RangeError(`${name} must be an integer of at least 1`);
  }
}

export function paginate(items, page, pageSize) {
  requirePositiveInteger(page, "page");
  requirePositiveInteger(pageSize, "pageSize");
  const totalPages = items.length === 0 ? 0 : Math.floor((items.length + pageSize - 1) / pageSize);
  const offset = (page - 1) * pageSize;
  const slice = [];
  for (let index = offset; index < Math.min(items.length, offset + pageSize); index += 1) slice.push(items[index]);
  return { items: slice, page, pageSize, totalPages };
}
