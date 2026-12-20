const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class UserError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "UserError";
    this.code = code;
  }
}

export function sameEmail(left, right) {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

export function validateEmail(email) {
  const trimmed = typeof email === "string" ? email.trim() : "";
  if (!EMAIL_PATTERN.test(trimmed)) throw new UserError("INVALID_EMAIL", "Invalid email address");
  return trimmed;
}

export function createUserRepo({ clock, users = [] }) {
  const records = new Map();

  function snapshot(record) {
    return { ...record };
  }

  const repo = {
    add({ id, email, displayName, timezone = "UTC" }) {
      const address = validateEmail(email);
      if (repo.findByEmail(address)) throw new UserError("EMAIL_TAKEN", "Email address already in use");
      const record = { id, email: address, displayName, timezone, version: 1, updatedAt: clock.now() };
      records.set(id, record);
      return snapshot(record);
    },

    get(id) {
      const record = records.get(id);
      return record ? snapshot(record) : undefined;
    },

    findByEmail(email) {
      for (const record of records.values()) if (sameEmail(record.email, email)) return snapshot(record);
      return undefined;
    },

    update(id, changes) {
      const record = records.get(id);
      if (!record) throw new UserError("NOT_FOUND", `No user ${id}`);
      const next = { ...record, ...changes, id, version: record.version + 1, updatedAt: clock.now() };
      records.set(id, next);
      return snapshot(next);
    },
  };

  for (const user of users) repo.add(user);
  return repo;
}
