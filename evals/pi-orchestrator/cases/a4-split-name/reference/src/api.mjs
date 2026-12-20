import { ConflictError, Directory, NotFoundError } from "./directory.mjs";
import { joinName, splitName } from "./names.mjs";
import { SearchIndex } from "./search.mjs";
import { ValidationError } from "./user.mjs";

const SUPPORTED_VERSIONS = new Set(["1", "2"]);

const presenters = {
  1: (user) => ({ id: user.id, name: joinName(user), email: user.email, team: user.team }),
  2: (user) => ({ id: user.id, givenName: user.givenName, familyName: user.familyName, email: user.email, team: user.team })
};

const readers = {
  1: (body) => {
    if (!("name" in body)) return body;
    const { name, ...rest } = body;
    return { ...rest, ...splitName(name) };
  },
  2: (body) => {
    if ("name" in body) throw new ValidationError("name", "name is not a version 2 field");
    return body;
  }
};

function failure(error) {
  if (error instanceof ValidationError) return { status: 400, body: { error: "invalid", field: error.field } };
  if (error instanceof NotFoundError) return { status: 404, body: { error: "not_found" } };
  if (error instanceof ConflictError) return { status: 409, body: { error: "conflict", field: error.field } };
  throw error;
}

function route(method, path) {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] !== "users" || parts.length > 2) return null;
  if (parts.length === 1) return { name: method === "GET" ? "list" : method === "POST" ? "create" : null };
  const id = decodeURIComponent(parts[1]);
  const names = { GET: "show", PATCH: "update", DELETE: "remove" };
  return { name: names[method] ?? null, id };
}

export function createApp({ users = [] } = {}) {
  const directory = new Directory();
  const index = new SearchIndex(directory);
  for (const user of users) directory.add(user);

  const actions = {
    list: ({ query, present }) => {
      const limit = query.limit === undefined ? 20 : Number(query.limit);
      if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new ValidationError("limit", "limit must be 1 to 100");
      const found = query.q === undefined ? directory.list().slice(0, limit) : index.search(query.q, { limit });
      return { status: 200, body: { users: found.map(present) } };
    },
    create: ({ body, present, read }) => ({ status: 201, body: { user: present(directory.add(read(body ?? {}))) } }),
    show: ({ id, present }) => ({ status: 200, body: { user: present(directory.require(id)) } }),
    update: ({ id, body, present, read }) => ({ status: 200, body: { user: present(directory.update(id, read(body ?? {}))) } }),
    remove: ({ id }) => {
      directory.remove(id);
      return { status: 204, body: null };
    }
  };

  function handle({ method, path, query = {}, body } = {}) {
    if (query.apiVersion !== undefined && !SUPPORTED_VERSIONS.has(query.apiVersion)) {
      return { status: 400, body: { error: "unsupported_api_version" } };
    }
    const matched = route(method, path ?? "");
    if (!matched) return { status: 404, body: { error: "no_route" } };
    if (!matched.name) return { status: 405, body: { error: "method_not_allowed" } };
    const version = query.apiVersion ?? "2";
    try {
      return actions[matched.name]({ id: matched.id, query, body, present: presenters[version], read: readers[version] });
    } catch (error) {
      return failure(error);
    }
  }

  return { directory, index, handle };
}
