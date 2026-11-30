import "server-only";

import { NextResponse } from "next/server";
import { sharePointMode } from "./env";
import { createListItem } from "./sharepoint";

/**
 * Shared plumbing for the four form routes: the error shape the client parses,
 * a reference generator, and the "mail is mandatory, SharePoint is not" rule.
 */

export function fail(status: number, errorCode: string, message: string) {
  return NextResponse.json({ error_code: errorCode, message }, { status });
}

/**
 * A short, human-quotable reference — the visitor reads it out on the phone, so
 * it avoids characters that are ambiguous when spoken or written by hand
 * (no 0/O, no 1/I). Not a secret and not a database key; nothing looks it up.
 */
export function reference(prefix: string): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  for (const byte of bytes) suffix += alphabet[byte % alphabet.length];
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `${prefix}-${stamp}-${suffix}`;
}

/**
 * Files the metadata row, but never at the cost of the submission.
 *
 * The mail is what actually delivers the enquiry to a person; the SharePoint
 * row is the record of it. If Graph is down or misconfigured, losing the row is
 * recoverable (the mail is still in the inbox) whereas failing the request would
 * make the visitor think their claim never arrived and send it again. So this
 * logs and swallows rather than throwing.
 */
export async function fileMetadata(
  listId: string,
  fields: Record<string, string | number | boolean | null>,
): Promise<void> {
  if (sharePointMode() === "off") return;
  try {
    await createListItem(listId, fields);
  } catch (error) {
    console.error("SharePoint filing failed — the mail was still sent.", error);
  }
}

/** Trims and collapses a form value, returning null for anything empty. */
export function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed === "" ? null : trimmed;
}

/**
 * Validates that every listed field arrived. Returns the missing names so the
 * response says which — these are developer-facing (the form does its own
 * client-side validation and shows translated copy).
 */
export function missingFields(
  payload: Record<string, unknown>,
  required: readonly string[],
): string[] {
  return required.filter((name) => clean(payload[name]) === null);
}
