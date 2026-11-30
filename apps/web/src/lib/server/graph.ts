import "server-only";

import { graphCredentials } from "./env";

/**
 * Microsoft Graph, over plain `fetch`.
 *
 * No SDK on purpose: this needs a handful of calls (get a token, create a list
 * item, upload a file, send a mail), and `@microsoft/microsoft-graph-client`
 * plus its auth packages would be a large dependency for that.
 *
 * Auth is the **client-credentials** flow: the app registration is a machine
 * identity for the website itself, holding application permissions. Visitors
 * never authenticate — they post a form to this app and the server talks to
 * Graph on their behalf. The secret stays server-side and is never sent to the
 * browser.
 */

const GRAPH = "https://graph.microsoft.com/v1.0";

type Token = { value: string; expiresAt: number };
let cachedToken: Token | null = null;

async function accessToken(): Promise<string> {
  // Tokens last an hour; re-fetch a minute early rather than racing expiry.
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const config = graphCredentials();
  const response = await fetch(
    `https://login.microsoftonline.com/${config.tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Graph token request failed (${response.status}): ${await response.text()}`);
  }

  const data = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return cachedToken.value;
}

/** An authenticated Graph call. Throws on any non-2xx, with Graph's own message. */
export async function graph(path: string, init: RequestInit): Promise<Response> {
  const response = await fetch(`${GRAPH}${path}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${await accessToken()}` },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Graph ${path} failed (${response.status}): ${await response.text()}`);
  }
  return response;
}
