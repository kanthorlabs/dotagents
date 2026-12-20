function emailKey(email) {
  return email.toLowerCase();
}

export function createUserStore() {
  const byId = new Map();
  const idByEmail = new Map();

  function insert(user) {
    const key = emailKey(user.email);
    if (byId.has(user.id)) throw new Error(`Duplicate user id ${user.id}`);
    if (idByEmail.has(key)) throw new Error(`Duplicate user email ${user.email}`);
    const stored = Object.freeze({ ...user });
    byId.set(stored.id, stored);
    idByEmail.set(key, stored.id);
    return stored;
  }

  function findByEmail(email) {
    const id = idByEmail.get(emailKey(email));
    return id === undefined ? undefined : byId.get(id);
  }

  function findById(id) {
    return byId.get(id);
  }

  function list() {
    return [...byId.values()];
  }

  return Object.freeze({ insert, findByEmail, findById, list, count: () => byId.size });
}
