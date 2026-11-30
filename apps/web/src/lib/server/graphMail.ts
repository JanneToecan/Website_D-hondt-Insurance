import "server-only";

import { graphMailbox } from "./env";
import { graph } from "./graph";
import type { Attachment } from "./mail";

/**
 * The `graph` mail transport: sends as a Microsoft 365 mailbox through Graph,
 * authenticated as the app registration rather than with a mailbox password.
 *
 * This is what makes a **shared mailbox** usable as the sender — it has no
 * password and cannot sign in to SMTP — and it keeps the mail inside the tenant
 * that the domain's SPF and DKIM already authorise.
 *
 * Permissions on the app registration (application, admin-consented), scoped to
 * the one mailbox with an application access policy — see docs/mail.md:
 * - `Mail.Send`      — always.
 * - `Mail.ReadWrite` — only for attachments of 3 MB and up, which Graph will
 *                      not take in one request; they go through a draft.
 */

/** Graph accepts attachments inline only while the message stays under this. */
const INLINE_LIMIT = 3 * 1024 * 1024;
/** Upload-session ranges must each stay under 4 MB. */
const UPLOAD_CHUNK = 3 * 1024 * 1024;

const recipients = (addresses: string) =>
  addresses
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean)
    .map((address) => ({ emailAddress: { address } }));

const fileAttachment = (attachment: Attachment) => ({
  "@odata.type": "#microsoft.graph.fileAttachment",
  name: attachment.filename,
  contentType: attachment.contentType,
  contentBytes: attachment.content.toString("base64"),
});

const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

/** Streams one attachment onto a draft in ranges, for files Graph won't take inline. */
async function uploadLargeAttachment(draft: string, attachment: Attachment): Promise<void> {
  const size = attachment.content.byteLength;
  const session = await graph(`${draft}/attachments/createUploadSession`, json({
    AttachmentItem: {
      attachmentType: "file",
      name: attachment.filename,
      size,
      contentType: attachment.contentType,
    },
  }));
  const { uploadUrl } = (await session.json()) as { uploadUrl: string };

  for (let start = 0; start < size; start += UPLOAD_CHUNK) {
    const end = Math.min(start + UPLOAD_CHUNK, size);
    // The upload URL is pre-authorised; Graph rejects a bearer token on it.
    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Range": `bytes ${start}-${end - 1}/${size}`,
      },
      body: new Uint8Array(attachment.content.subarray(start, end)),
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(
        `Graph attachment upload failed (${response.status}): ${await response.text()}`,
      );
    }
  }
}

export async function sendViaGraph(options: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<void> {
  const mailbox = `/users/${encodeURIComponent(graphMailbox())}`;
  const attachments = options.attachments ?? [];
  const message = {
    subject: options.subject,
    body: { contentType: "Text", content: options.text },
    toRecipients: recipients(options.to),
    ...(options.replyTo ? { replyTo: recipients(options.replyTo) } : {}),
  };

  const attachedBytes = attachments.reduce((sum, a) => sum + a.content.byteLength, 0);
  if (attachedBytes < INLINE_LIMIT) {
    await graph(`${mailbox}/sendMail`, json({
      message: { ...message, attachments: attachments.map(fileAttachment) },
      saveToSentItems: true,
    }));
    return;
  }

  // Too big for one request: build a draft, attach to it, then send the draft.
  const created = await graph(`${mailbox}/messages`, json(message));
  const { id } = (await created.json()) as { id: string };
  const draft = `${mailbox}/messages/${id}`;

  for (const attachment of attachments) {
    if (attachment.content.byteLength < INLINE_LIMIT) {
      await graph(`${draft}/attachments`, json(fileAttachment(attachment)));
    } else {
      await uploadLargeAttachment(draft, attachment);
    }
  }

  await graph(`${draft}/send`, { method: "POST" });
}
