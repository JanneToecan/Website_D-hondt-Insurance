import "server-only";
import type { NextResponse } from "next/server";
import {
  ATTACHMENT_TYPES,
  MAX_ATTACHMENTS,
  MAX_ATTACHMENT_BYTES,
  extensionOf,
} from "@/config/uploads";
import type { Attachment } from "./mail";
import { clean, fail } from "./submission";

/**
 * Validates and decodes the base64 attachments of a contact or claim payload.
 * Returns the mail attachments, or the error response the route should return.
 * The route must not trust the form's own checks, so they are repeated here.
 */
export function parseAttachments(
  uploads: unknown,
): { attachments: Attachment[] } | { error: NextResponse } {
  const list = uploads ?? [];
  if (!Array.isArray(list) || list.length > MAX_ATTACHMENTS) {
    return { error: fail(422, "422-ATT-COUNT", `At most ${MAX_ATTACHMENTS} attachments are allowed.`) };
  }

  const attachments: Attachment[] = [];
  for (const upload of list) {
    const filename = clean(upload?.filename) ?? "";
    // The content type comes from the extension, never from the request.
    const contentType = ATTACHMENT_TYPES[extensionOf(filename)];
    if (!contentType) {
      return { error: fail(415, "415-ATT-TYPE", `Unsupported attachment type: ${filename}`) };
    }
    const content = Buffer.from(typeof upload.data === "string" ? upload.data : "", "base64");
    if (content.byteLength === 0) {
      return { error: fail(400, "400-ATT-EMPTY", `Attachment is empty: ${filename}`) };
    }
    attachments.push({ filename, content, contentType });
  }

  const attachedBytes = attachments.reduce((sum, a) => sum + a.content.byteLength, 0);
  if (attachedBytes > MAX_ATTACHMENT_BYTES) {
    return { error: fail(413, "413-ATT-SIZE", `Attachments exceed ${MAX_ATTACHMENT_BYTES} bytes.`) };
  }
  return { attachments };
}
