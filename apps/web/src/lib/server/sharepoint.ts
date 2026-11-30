import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { sharePointMode, sharePointSiteId } from "./env";
import { graph } from "./graph";

/**
 * SharePoint filing through Microsoft Graph (see `graph.ts` for the auth). The
 * app registration holds `Sites.Selected` on the one site, nothing wider.
 */

/**
 * Creates one row in a SharePoint list. `fields` keys must be the list's
 * **internal** column names, which are not always what the column header shows
 * — see `docs/sharepoint.md` for how to read them off the list.
 */
export async function createListItem(
  listId: string,
  fields: Record<string, string | number | boolean | null>,
): Promise<void> {
  if (sharePointMode() === "dry-run") {
    console.info(
      [
        "",
        "=".repeat(72),
        "SHAREPOINT ROW (not written — SHAREPOINT_MODE=dry-run)",
        `List : ${listId}`,
        "-".repeat(72),
        ...Object.entries(fields).map(
          ([column, value]) => `${column.padEnd(20)} : ${value ?? "(empty)"}`,
        ),
        "=".repeat(72),
        "",
      ].join("\n"),
    );
    return;
  }

  await graph(`/sites/${sharePointSiteId()}/lists/${listId}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields }),
  });
}

/**
 * Uploads a file to a document library and returns its URL.
 *
 * Uses the simple upload, which Graph caps at 4 MB. The route rejects anything
 * larger before reaching here, so an oversized CV is a clear validation error
 * rather than a Graph 413.
 */
export async function uploadFile(
  driveId: string,
  filename: string,
  content: Buffer,
  contentType: string,
): Promise<string> {
  // A colon would end the path segment; the rest Graph rejects in an item path.
  const safe = filename.replace(/[\\/:*?"<>|#%]/g, "-");

  if (sharePointMode() === "dry-run") {
    // Written to disk so the CV can actually be opened and checked — that is the
    // part most likely to be wrong (base64 round trip, truncation, MIME type).
    const dir = path.join(process.cwd(), "..", "..", ".sharepoint-dryrun");
    await mkdir(dir, { recursive: true });
    const target = path.join(dir, safe);
    await writeFile(target, content);
    console.info(
      `[sharepoint] dry-run: would upload ${safe} (${contentType}, ` +
        `${content.byteLength} bytes) to drive ${driveId} — saved to ${target}`,
    );
    return `file://${target}`;
  }

  const response = await graph(`/drives/${driveId}/root:/${encodeURIComponent(safe)}:/content`, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: new Uint8Array(content),
  });

  const data = (await response.json()) as { webUrl?: string };
  return data.webUrl ?? "";
}
