export class HttpError extends Error {
  constructor(status, url) {
    super(`request to ${url} failed with status ${status}`);
    this.name = "HttpError";
    this.status = status;
    this.retryable = status >= 500 || status === 429;
  }
}

export function createHttpClient(config, { transport }) {
  const { baseUrl, keepAlive } = config.http;
  const timeoutMs = Math.round(config.http.timeout * 1000);
  const headers = {
    "user-agent": `${config.service.name}/${config.service.environment}`,
    connection: keepAlive ? "keep-alive" : "close"
  };

  async function request(method, path, body) {
    const url = new URL(path, baseUrl).href;
    const response = await transport({ method, url, headers, body, timeoutMs });
    if (response.status >= 400) throw new HttpError(response.status, url);
    return response;
  }

  return {
    request,
    get: (path) => request("GET", path),
    post: (path, body) => request("POST", path, body)
  };
}
