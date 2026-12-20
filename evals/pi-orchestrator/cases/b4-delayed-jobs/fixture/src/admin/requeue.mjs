export function requeueDead(queue, ids = null) {
  const targets = ids ?? queue.deadLetters().map((letter) => letter.id);
  const requeued = [];
  const skipped = [];
  for (const id of targets) {
    if (queue.requeue(id)) requeued.push(id);
    else skipped.push(id);
  }
  return { requeued, skipped };
}

export function purgeFinished(queue, ids) {
  return ids.filter((id) => queue.forget(id));
}
