import { UserError } from "../repo/users.mjs";

const STATUS_BY_CODE = {
  NOT_FOUND: 404,
  UNKNOWN_USER: 401,
  EMAIL_TAKEN: 409,
  INVALID_EMAIL: 422,
  INVALID_FIELD: 422,
};

function bearer(headers = {}) {
  const value = headers.authorization ?? "";
  return value.startsWith("Bearer ") ? value.slice(7).trim() : "";
}

export function createProfileApi({ sessions, profiles }) {
  const routes = [
    ["POST", /^\/sessions$/, false, async ({ body }) => {
      const { token } = sessions.signIn(body?.email ?? "", { device: body?.device });
      return { status: 201, body: { token } };
    }],
    ["GET", /^\/me\/profile$/, true, async ({ claims }) => ({ status: 200, body: await profiles.getProfile(claims) })],
    ["PATCH", /^\/me\/profile$/, true, async ({ claims, body }) => ({
      status: 200,
      body: await profiles.updateProfile(claims, body ?? {}),
    })],
    ["PUT", /^\/me\/email$/, true, async ({ claims, body }) => ({
      status: 200,
      body: await profiles.changeEmail(claims, body?.email),
    })],
    ["GET", /^\/me\/sessions$/, true, async ({ claims }) => ({ status: 200, body: await sessions.listSessions(claims) })],
    ["DELETE", /^\/me\/sessions\/([\w-]+)$/, true, async ({ claims, match }) => ({
      status: 200,
      body: await sessions.revokeSession(claims, match[1]),
    })],
  ];

  async function dispatch({ method, path, headers, body }) {
    for (const [verb, pattern, needsAuth, handler] of routes) {
      const match = pattern.exec(path);
      if (!match || verb !== method) continue;
      const claims = needsAuth ? sessions.authenticate(bearer(headers)) : undefined;
      if (needsAuth && !claims) return { status: 401, body: { error: "UNAUTHENTICATED" } };
      return handler({ claims, body, match });
    }
    return { status: 404, body: { error: "NOT_FOUND" } };
  }

  return {
    async handle(request) {
      try {
        return await dispatch(request);
      } catch (error) {
        if (!(error instanceof UserError)) throw error;
        return { status: STATUS_BY_CODE[error.code] ?? 400, body: { error: error.code, message: error.message } };
      }
    },
  };
}
