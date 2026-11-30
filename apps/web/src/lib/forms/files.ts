import type { FileUpload } from "@/lib/api/types";

/**
 * Files travel as base64 in the JSON body rather than as multipart, because the
 * routes hand them straight to Graph, which wants bytes either way.
 *
 * Chunked because `String.fromCharCode(...bytes)` spreads every byte as an
 * argument, and a multi-megabyte file blows the call stack.
 */
async function toBase64(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export async function encodeFile(file: File): Promise<FileUpload> {
  return {
    filename: file.name,
    content_type: file.type || "application/octet-stream",
    data: await toBase64(file),
  };
}
