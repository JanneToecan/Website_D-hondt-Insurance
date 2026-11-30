import { NextResponse } from "next/server";
import type { ApplicationPayload } from "@/lib/api/types";
import { cvDriveId, listIds, mailRecipients, sharePointMode } from "@/lib/server/env";
import { formatFields, sendMail, type Attachment } from "@/lib/server/mail";
import { uploadFile } from "@/lib/server/sharepoint";
import { clean, fail, fileMetadata, missingFields, reference } from "@/lib/server/submission";

export const dynamic = "force-dynamic";

const REQUIRED = [
  "first_name",
  "last_name",
  "email",
  "phone",
  "street",
  "postal_code",
  "city",
  "highest_diploma",
  "motivation",
] as const;

/** Graph's simple upload caps at 4 MB; reject earlier so the error is clear. */
const MAX_CV_BYTES = 4 * 1024 * 1024;

const ALLOWED_CV_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/rtf",
  "text/plain",
]);

export async function POST(request: Request) {
  let payload: ApplicationPayload;
  try {
    payload = (await request.json()) as ApplicationPayload;
  } catch {
    return fail(400, "400-REQ-JSON", "Request body is not valid JSON.");
  }

  const missing = missingFields(payload as unknown as Record<string, unknown>, REQUIRED);
  if (missing.length > 0) {
    return fail(422, "422-VAL-REQ", `Missing required fields: ${missing.join(", ")}`);
  }

  // The privacy checkbox is `required` in the form, so a false here means the
  // post did not come from the form. Applications carry personal data; storing
  // one without consent is exactly what must not happen.
  if (payload.consent !== true) {
    return fail(422, "422-VAL-CONSENT", "Consent is required to store an application.");
  }

  let cv: Attachment | null = null;
  if (payload.cv) {
    const { filename, content_type: contentType, data } = payload.cv;
    if (!ALLOWED_CV_TYPES.has(contentType)) {
      return fail(415, "415-CV-TYPE", `Unsupported CV type: ${contentType}`);
    }
    let content: Buffer;
    try {
      content = Buffer.from(data, "base64");
    } catch {
      return fail(400, "400-CV-ENCODING", "CV is not valid base64.");
    }
    if (content.byteLength === 0) return fail(400, "400-CV-EMPTY", "CV file is empty.");
    if (content.byteLength > MAX_CV_BYTES) {
      return fail(413, "413-CV-SIZE", `CV is larger than ${MAX_CV_BYTES} bytes.`);
    }
    cv = { filename: clean(filename) ?? "cv", content, contentType };
  }

  const ref = reference("SOL");
  const name = `${clean(payload.first_name)} ${clean(payload.last_name)}`;
  // "" / null is the spontaneous application — a real answer, not missing data.
  const vacancy = clean(payload.vacancy_key) ?? "spontaan";

  try {
    await sendMail({
      to: mailRecipients().applicationsTo,
      subject: `Sollicitatie — ${name} · ${vacancy} (${ref})`,
      replyTo: clean(payload.email) ?? undefined,
      // The CV rides along on the mail as well as going to SharePoint, so HR can
      // open it straight from the inbox without following a link.
      attachments: cv ? [cv] : undefined,
      text: [
        `Nieuwe sollicitatie via de website.`,
        ``,
        formatFields({
          Referentie: ref,
          Naam: name,
          Vacature: vacancy,
          "E-mail": clean(payload.email),
          Telefoon: clean(payload.phone),
          Straat: clean(payload.street),
          Postcode: clean(payload.postal_code),
          Gemeente: clean(payload.city),
          Diploma: clean(payload.highest_diploma),
          "Beschikbaar vanaf": clean(payload.available_from),
          CV: cv ? cv.filename : "geen CV toegevoegd",
          Taal: clean(payload.locale),
        }),
        ``,
        `Motivatie:`,
        clean(payload.motivation) ?? "",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Application mail failed", error);
    return fail(502, "502-MAIL-SEND", "Could not send the application mail.");
  }

  // Same rule as the metadata row: the mail already carries the CV, so a failed
  // upload must not fail the application.
  let cvUrl: string | null = null;
  if (cv && sharePointMode() !== "off") {
    try {
      cvUrl = await uploadFile(
        cvDriveId(),
        // Prefix with the reference so the library sorts per application and two
        // applicants who both name their file "cv.pdf" do not collide.
        `${ref}-${cv.filename}`,
        cv.content,
        cv.contentType,
      );
    } catch (error) {
      console.error("CV upload failed — the mail attachment still went out.", error);
    }
  }

  await fileMetadata(listIds().applications, {
    Title: ref,
    FirstName: clean(payload.first_name),
    LastName: clean(payload.last_name),
    Email: clean(payload.email),
    Phone: clean(payload.phone),
    VacancyKey: vacancy,
    AvailableFrom: clean(payload.available_from),
    Street: clean(payload.street),
    PostalCode: clean(payload.postal_code),
    City: clean(payload.city),
    HighestDiploma: clean(payload.highest_diploma),
    Motivation: clean(payload.motivation),
    CvUrl: cvUrl,
    Locale: clean(payload.locale),
  });

  return NextResponse.json({ reference: ref });
}
