/**
 * What the contact form accepts as attachments. Shared by the form (to refuse a
 * file before it is encoded and posted) and the route (which must not trust the
 * form).
 *
 * Keyed by extension rather than by the browser's MIME type: Windows reports an
 * empty type for HEIC photos and some Office files, so the type cannot be relied
 * on. The route sets the content type from this map, not from the request.
 */
export const ATTACHMENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  txt: "text/plain",
};

/** For the file input's `accept` attribute. */
export const ATTACHMENT_ACCEPT = Object.keys(ATTACHMENT_TYPES)
  .map((ext) => `.${ext}`)
  .join(",");

export const MAX_ATTACHMENTS = 5;

/**
 * Combined size of all attachments. Base64 adds a third on the wire, so the
 * request body tops out around 14 MB. Anything over 3 MB goes to Graph through a
 * draft + upload session, which needs `Mail.ReadWrite` (see docs/mail.md).
 */
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

/** The lower-cased extension of `filename`, or "" when it has none. */
export function extensionOf(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot === -1 ? "" : filename.slice(dot + 1).toLowerCase();
}
