export function* combinations(items, size, start = 0, prefix = []) {
  if (prefix.length === size) {
    yield prefix;
    return;
  }
  for (let index = start; index <= items.length - (size - prefix.length); index += 1) {
    yield* combinations(items, size, index + 1, [...prefix, items[index]]);
  }
}
