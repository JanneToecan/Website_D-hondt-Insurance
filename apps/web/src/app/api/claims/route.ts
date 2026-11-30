import { NextResponse } from "next/server";
import type { ClaimPayload } from "@/lib/api/types";
import { listIds, mailRecipients } from "@/lib/server/env";
import { parseAttachments } from "@/lib/server/attachments";
import { formatFields, sendMail } from "@/lib/server/mail";
import { clean, fail, fileMetadata, missingFields, reference } from "@/lib/server/submission";

export const dynamic = "force-dynamic";

// Per the claim frame, only the person and the description are required; the
// business and address details are optional (a private customer has no VAT).
const REQUIRED = [
  "insured_first_name",
  "insured_last_name",
  "email",
  "phone",
  "message",
] as const;

export async function POST(request: Request) {
  let payload: ClaimPayload;
  try {
    payload = (await request.json()) as ClaimPayload;
  } catch {
    return fail(400, "400-REQ-JSON", "Request body is not valid JSON.");
  }

  const missing = missingFields(payload as unknown as Record<string, unknown>, REQUIRED);
  if (missing.length > 0) {
    return fail(422, "422-VAL-REQ", `Missing required fields: ${missing.join(", ")}`);
  }

  // Photos of the damage and the like ride along on the mail only, as on the
  // contact form. The Claims list has no column for their names (yet).
  const parsed = parseAttachments(payload.attachments);
  if ("error" in parsed) return parsed.error;
  const { attachments } = parsed;

  const ref = reference("SC");
  const insured = `${clean(payload.insured_first_name)} ${clean(payload.insured_last_name)}`;

  try {
    await sendMail({
      to: mailRecipients().claimsTo,
      subject: `Schadeaangifte — ${insured} (${ref})`,
      replyTo: clean(payload.email) ?? undefined,
      attachments,
      text: [
        `Nieuwe schadeaangifte via de website.`,
        ``,
        formatFields({
          Referentie: ref,
          Verzekerde: insured,
          Bedrijf: clean(payload.company),
          Hoofdactiviteit: clean(payload.sector),
          BTW: clean(payload.vat),
          Straat: clean(payload.street),
          Postcode: clean(payload.postal_code),
          Gemeente: clean(payload.city),
          "E-mail": clean(payload.email),
          Telefoon: clean(payload.phone),
          Bijlagen: attachments.map((a) => a.filename).join(", ") || null,
          Taal: clean(payload.locale),
        }),
        ``,
        `Omschrijving van de schade:`,
        clean(payload.message) ?? "",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Claim mail failed", error);
    return fail(502, "502-MAIL-SEND", "Could not send the claim mail.");
  }

  await fileMetadata(listIds().claims, {
    Title: ref,
    Company: clean(payload.company),
    Sector: clean(payload.sector),
    Vat: clean(payload.vat),
    Street: clean(payload.street),
    PostalCode: clean(payload.postal_code),
    City: clean(payload.city),
    InsuredFirstName: clean(payload.insured_first_name),
    InsuredLastName: clean(payload.insured_last_name),
    Email: clean(payload.email),
    Phone: clean(payload.phone),
    Message: clean(payload.message),
    Locale: clean(payload.locale),
  });

  return NextResponse.json({ reference: ref });
}
