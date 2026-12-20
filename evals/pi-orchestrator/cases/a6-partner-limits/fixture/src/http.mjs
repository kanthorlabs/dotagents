import { createServer } from "node:http";

const MAX_BODY_BYTES = 1024 * 1024;

function readBody(message) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    message.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("body too large"), { status: 413 }));
        message.destroy();
        return;
      }
      chunks.push(chunk);
    });
    message.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    message.on("error", reject);
  });
}

export async function toRequest(message) {
  const url = new URL(message.url ?? "/", "http://gateway.local");
  return {
    method: message.method ?? "GET",
    path: url.pathname,
    query: Object.fromEntries(url.searchParams),
    headers: Object.fromEntries(Object.entries(message.headers).map(([name, value]) => [name.toLowerCase(), Array.isArray(value) ? value[0] : value])),
    body: await readBody(message)
  };
}

export function writeResponse(target, response) {
  const body = response.body === undefined || response.body === null ? "" : JSON.stringify(response.body);
  target.writeHead(response.status, { "content-type": "application/json", ...response.headers });
  target.end(body);
}

export function startServer(gateway, { port = 8080, host = "127.0.0.1" } = {}) {
  const server = createServer(async (message, target) => {
    try {
      writeResponse(target, await gateway.handle(await toRequest(message)));
    } catch (error) {
      writeResponse(target, { status: error.status ?? 502, headers: {}, body: { error: error.status ? "invalid_request" : "upstream_failed" } });
    }
  });
  return new Promise((resolve) => server.listen(port, host, () => resolve(server)));
}
