export function compareJobs(left, right) {
  return right.priority - left.priority || left.seq - right.seq;
}

function position(list, job) {
  let low = 0;
  let high = list.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (compareJobs(list[middle], job) < 0) low = middle + 1;
    else high = middle;
  }
  return low;
}

export function insert(list, job) {
  list.splice(position(list, job), 0, job);
}

export function removeById(list, id, jobs) {
  const job = jobs.get(id);
  if (!job) return false;
  const index = position(list, job);
  if (list[index]?.id !== id) return false;
  list.splice(index, 1);
  return true;
}

export function takeFirst(list) {
  return list.shift() ?? null;
}
