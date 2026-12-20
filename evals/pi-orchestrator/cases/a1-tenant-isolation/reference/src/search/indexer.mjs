function toDocument(task) {
  return {
    id: task.id,
    tenantId: task.tenantId,
    title: task.title,
    status: task.status,
    assignee: task.assignee,
    tags: task.tags
  };
}

export function attachIndexer(repo, index) {
  const detach = [
    repo.on("task.created", (task) => index.add(toDocument(task))),
    repo.on("task.updated", (task) => index.add(toDocument(task))),
    repo.on("task.deleted", (task) => index.remove(task.id))
  ];
  return () => detach.forEach((stop) => stop());
}
