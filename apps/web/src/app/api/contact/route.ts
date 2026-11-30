import { NextResponse } from "next/server";
import type { ContactPayload } from "@/lib/api/types";
import { listIds, mailRecipients } from "@/lib/server/env";
import { parseAttachments } from "@/lib/server/attachments";
import { formatFields, sendMail } from "@/lib/server/mail";
import { clean, fail, fileMetadata, missingFields, reference } from "@/lib/server/submission";

/** Mail and Graph are per-request work; nothing here can be prerendered. */
export const dynamic = "force-dynamic";

const REQUIRED = ["first_name", "last_name", "email", "phone", "message"] as const;

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return fail(400, "400-REQ-JSON", "Request body is not valid JSON.");
  }

  const missing = missingFields(payload as unknown as Record<string, unknown>, REQUIRED);
  if (missing.length > 0) {
    return fail(422, "422-VAL-REQ", `Missing required fields: ${missing.join(", ")}`);
  }

  // The files ride along on the mail only — there is no document library for
  // contact enquiries. The SharePoint row records just their names, so the list
  // shows which enquiries came with files (find them in the mail by reference).
  const parsed = parseAttachments(payload.attachments);
  if ("error" in parsed) return parsed.error;
  const { attachments } = parsed;
  const attachmentNames = attachments.map((a) => a.filename).join(", ") || null;

  const ref = reference("CT");
  const name = `${clean(payload.first_name)} ${clean(payload.last_name)}`;

  try {
    await sendMail({
      to: mailRecipients().contactTo,
      subject: `Contactformulier — ${name} (${ref})`,
      replyTo: clean(payload.email) ?? undefined,
      attachments,
      text: [
        `Nieuw bericht via het contactformulier.`,
        ``,
        formatFields({
          Referentie: ref,
          Naam: name,
          "E-mail": clean(payload.email),
          Telefoon: clean(payload.phone),
          Bedrijf: clean(payload.company),
          Activiteit: clean(payload.activity),
          BTW: clean(payload.vat),
          Straat: clean(payload.street),
          Postcode: clean(payload.postal_code),
          Gemeente: clean(payload.city),
          Bijlagen: attachmentNames,
          Taal: clean(payload.locale),
        }),
        ``,
        `Bericht:`,
        clean(payload.message) ?? "",
      ].join("\n"),
    });
  } catch (error) {
    // The mail is the delivery mechanism — if it fails the enquiry is lost, so
    // the visitor must be told rather than shown a success screen.
    console.error("Contact mail failed", error);
    return fail(502, "502-MAIL-SEND", "Could not send the contact mail.");
  }

  await fileMetadata(listIds().contact, {
    Title: ref,
    FirstName: clean(payload.first_name),
    LastName: clean(payload.last_name),
    Email: clean(payload.email),
    Phone: clean(payload.phone),
    Company: clean(payload.company),
    Activity: clean(payload.activity),
    Vat: clean(payload.vat),
    Street: clean(payload.street),
    PostalCode: clean(payload.postal_code),
    City: clean(payload.city),
    Message: clean(payload.message),
    AttachmentNames: attachmentNames,
    Locale: clean(payload.locale),
  });

  return NextResponse.json({ reference: ref });
}
