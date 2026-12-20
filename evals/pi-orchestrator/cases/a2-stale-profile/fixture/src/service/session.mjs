import { UserError } from "../repo/users.mjs";

function toSummary(session) {
  return { id: session.id, device: session.device, createdAt: session.createdAt };
}

export function createSessionService({ users, cache, clock, ids }) {
  const sessions = new Map();

  function activeFor(userId) {
    return [...sessions.values()]
      .filter((session) => session.userId === userId && session.revokedAt === null)
      .sort((a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id))
      .map(toSummary);
  }

  return {
    signIn(email, { device = "unknown" } = {}) {
      const user = users.findByEmail(email);
      if (!user) throw new UserError("UNKNOWN_USER", "Unknown email address");
      const session = {
        id: ids.next(),
        userId: user.id,
        email: user.email,
        device,
        createdAt: clock.now(),
        revokedAt: null,
      };
      sessions.set(session.id, session);
      cache.invalidate("sessions", user.email);
      return { token: session.id, claims: { sub: user.id, email: user.email } };
    },

    authenticate(token) {
      const session = sessions.get(token);
      if (!session || session.revokedAt !== null) return undefined;
      if (!users.get(session.userId)) return undefined;
      return { sub: session.userId, email: session.email, sessionId: session.id };
    },

    async listSessions(claims) {
      return cache.getOrLoad("sessions", claims.email, async () => activeFor(claims.sub));
    },

    async revokeSession(claims, sessionId) {
      const session = sessions.get(sessionId);
      if (!session || session.userId !== claims.sub) throw new UserError("NOT_FOUND", `No session ${sessionId}`);
      if (session.revokedAt === null) session.revokedAt = clock.now();
      cache.invalidate("sessions", claims.email);
      return toSummary(session);
    },
  };
}
