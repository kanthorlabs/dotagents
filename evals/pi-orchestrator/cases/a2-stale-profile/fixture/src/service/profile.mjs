import { UserError, validateEmail } from "../repo/users.mjs";

const EDITABLE_FIELDS = ["displayName", "timezone"];

function toProfile(user) {
  return Object.freeze({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    timezone: user.timezone,
    version: user.version,
  });
}

export function createProfileService({ users, cache }) {
  function requireUser(id) {
    const user = users.get(id);
    if (!user) throw new UserError("NOT_FOUND", `No user ${id}`);
    return user;
  }

  return {
    async getProfile(claims) {
      return cache.getOrLoad("profile", claims.email, async () => toProfile(requireUser(claims.sub)));
    },

    async updateProfile(claims, changes) {
      requireUser(claims.sub);
      const accepted = {};
      for (const field of EDITABLE_FIELDS) {
        if (changes[field] === undefined) continue;
        if (typeof changes[field] !== "string" || changes[field].trim() === "") {
          throw new UserError("INVALID_FIELD", `Invalid ${field}`);
        }
        accepted[field] = changes[field].trim();
      }
      const updated = users.update(claims.sub, accepted);
      cache.invalidate("profile", claims.email);
      return toProfile(updated);
    },

    async changeEmail(claims, newEmail) {
      const user = requireUser(claims.sub);
      const address = validateEmail(newEmail);
      const owner = users.findByEmail(address);
      if (owner && owner.id !== user.id) throw new UserError("EMAIL_TAKEN", "Email address already in use");
      const updated = users.update(user.id, { email: address });
      cache.invalidate("profile", claims.email);
      return toProfile(updated);
    },
  };
}
