function toDocument(task) {
  return {
    id: task.id,
    title: task.title,
    status: task.status,
    assignee: task.assignee,
    tags: task.tags
  };
}

export function attachIndexer(repo, indexFor) {
  const detach = [
    repo.on("task.created", (task) => indexFor(task.tenantId).add(toDocument(task))),
    repo.on("task.updated", (task) => indexFor(task.tenantId).add(toDocument(task))),
    repo.on("task.deleted", (task) => indexFor(task.tenantId).remove(task.id))
  ];
  return () => detach.forEach((stop) => stop());
}
