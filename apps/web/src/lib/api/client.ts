/**
 * Thin fetch wrapper around this app's own form endpoints.
 *
 * These used to be a separate FastAPI service on AWS reached through
 * `NEXT_PUBLIC_API_URL`. There is no separate service any more — the routes
 * live in `app/api/*` in this same app, so every request is **same-origin**:
 * no base URL to configure, no CORS, and nothing about the mail or SharePoint
 * credentials is visible to the browser.
 */

export class ApiError extends Error {
  constructor(
    readonly status: number,
    /** The route's `xxx-YYY-ZZZ` code, when it sent one. */
    readonly errorCode: string | null,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * The routes answer failures as `{ error_code, message }`. The message is
 * English and written for developers, so it is carried for logging only —
 * what the visitor sees is the form's own translated copy.
 */
async function toApiError(response: Response): Promise<ApiError> {
  let errorCode: string | null = null;
  let message = `Request failed with status ${response.status}`;

  try {
    const data: unknown = await response.json();
    if (data && typeof data === "object") {
      const record = data as Record<string, unknown>;
      if (typeof record.error_code === "string") errorCode = record.error_code;
      if (typeof record.message === "string") message = record.message;
    }
  } catch {
    // Not JSON — a gateway timeout page, say. Keep the status-based message.
  }

  return new ApiError(response.status, errorCode, message);
}

export async function postJson<TResponse>(path: string, body: unknown): Promise<TResponse> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch (cause) {
    // Network-level failure: the visitor is offline or the request was cut off.
    // `fetch` rejects rather than returning a response.
    throw new ApiError(
      0,
      "network",
      cause instanceof Error ? cause.message : "Network request failed",
    );
  }

  if (!response.ok) throw await toApiError(response);

  return response.json() as Promise<TResponse>;
}
