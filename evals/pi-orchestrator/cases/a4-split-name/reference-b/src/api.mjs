import { ConflictError, Directory, NotFoundError } from "./directory.mjs";
import { representation } from "./representations.mjs";
import { SearchIndex } from "./search.mjs";
import { ValidationError } from "./user.mjs";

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
    list: ({ query, wire }) => {
      const limit = query.limit === undefined ? 20 : Number(query.limit);
      if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new ValidationError("limit", "limit must be 1 to 100");
      const found = query.q === undefined ? directory.list().slice(0, limit) : index.search(query.q, { limit });
      return { status: 200, body: { users: found.map(wire.toWire) } };
    },
    create: ({ body, wire }) => ({ status: 201, body: { user: wire.toWire(directory.add(wire.fromWire(body ?? {}))) } }),
    show: ({ id, wire }) => ({ status: 200, body: { user: wire.toWire(directory.require(id)) } }),
    update: ({ id, body, wire }) => ({ status: 200, body: { user: wire.toWire(directory.update(id, wire.fromWire(body ?? {}))) } }),
    remove: ({ id }) => {
      directory.remove(id);
      return { status: 204, body: null };
    }
  };

  function handle({ method, path, query = {}, body } = {}) {
    const wire = representation(query.apiVersion);
    if (!wire) return { status: 400, body: { error: "unsupported_api_version" } };
    const matched = route(method, path ?? "");
    if (!matched) return { status: 404, body: { error: "no_route" } };
    if (!matched.name) return { status: 405, body: { error: "method_not_allowed" } };
    try {
      return actions[matched.name]({ id: matched.id, query, body, wire });
    } catch (error) {
      return failure(error);
    }
  }

  return { directory, index, handle };
}
