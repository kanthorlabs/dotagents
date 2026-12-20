import { createProfileApi } from "./api/profile.mjs";
import { createCache } from "./cache/store.mjs";
import { createUserRepo } from "./repo/users.mjs";
import { createProfileService } from "./service/profile.mjs";
import { createSessionService } from "./service/session.mjs";

export function sequentialIds(prefix = "s") {
  let next = 0;
  return {
    next() {
      next += 1;
      return `${prefix}-${String(next).padStart(4, "0")}`;
    },
  };
}

export function createApp({ clock, ids = sequentialIds(), users: seed = [], ttlSeconds } = {}) {
  const cache = createCache({ clock, ...(ttlSeconds ? { ttlSeconds } : {}) });
  const users = createUserRepo({ clock, users: seed });
  const profiles = createProfileService({ users, cache });
  const sessions = createSessionService({ users, cache, clock, ids });
  const api = createProfileApi({ sessions, profiles });
  return { api, cache, users, profiles, sessions };
}
