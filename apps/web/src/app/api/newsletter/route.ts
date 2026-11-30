import { NextResponse } from "next/server";
import type { SubscribePayload } from "@/lib/api/types";
import { newsletterConfig } from "@/lib/server/env";
import { clean, fail } from "@/lib/server/submission";

export const dynamic = "force-dynamic";

/**
 * Newsletter sign-up, handed to the mail platform.
 *
 * The site used to run its own double opt-in: it stored a pending subscriber,
 * mailed a token, and had `/newsletter/confirm` and `/newsletter/unsubscribe`
 * pages to settle it. That needs a datastore, and there isn't one any more.
 *
 * Doing opt-in *badly* is worse than not doing it, so this hands the address to
 * a platform that already does it properly — it sends the confirmation mail,
 * records when consent was given, and hosts the unsubscribe page that every
 * campaign has to link to. Those two pages are gone from this app on purpose.
 *
 * Written against Brevo's API (EU-hosted, which keeps the subscriber list in
 * scope for GDPR). Swapping providers means changing this one function.
 */
export async function POST(request: Request) {
  let payload: SubscribePayload;
  try {
    payload = (await request.json()) as SubscribePayload;
  } catch {
    return fail(400, "400-REQ-JSON", "Request body is not valid JSON.");
  }

  const email = clean(payload.email);
  if (!email || !email.includes("@")) {
    return fail(422, "422-VAL-EMAIL", "A valid email address is required.");
  }

  // The checkbox is `required` in the form, so a false means this did not come
  // from it. Consent is the whole basis for mailing someone.
  if (payload.consent !== true) {
    return fail(422, "422-VAL-CONSENT", "Consent is required to subscribe.");
  }

  const config = newsletterConfig();
  if (!config.apiKey || !config.listId || !config.templateId || !config.redirectUrl) {
    // Deliberately not a fake success: telling someone to check their inbox when
    // no mail is coming is worse than showing them the form's error state.
    console.error(
      "Newsletter is not configured — set NEWSLETTER_API_KEY, NEWSLETTER_LIST_ID, " +
        "NEWSLETTER_TEMPLATE_ID and NEWSLETTER_REDIRECT_URL. See apps/web/.env.example.",
    );
    return fail(503, "503-NL-CONFIG", "Newsletter provider is not configured.");
  }

  let response: Response;
  try {
    response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": config.apiKey },
      body: JSON.stringify({
        email,
        includeListIds: [Number(config.listId)],
        templateId: Number(config.templateId),
        redirectionUrl: config.redirectUrl,
        attributes: { LANGUAGE: clean(payload.locale) ?? "nl" },
      }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Newsletter provider unreachable", error);
    return fail(502, "502-NL-NETWORK", "Could not reach the newsletter provider.");
  }

  if (response.ok) return NextResponse.json({ status: "pending" });

  // An address already on the list gets no confirmation mail, so "check your
  // inbox" would be wrong — the form shows a different message for this.
  const body = await response.text();
  if (response.status === 400 && /already|exist/i.test(body)) {
    return NextResponse.json({ status: "already_confirmed" });
  }

  console.error(`Newsletter subscribe failed (${response.status}): ${body}`);
  return fail(502, "502-NL-PROVIDER", "The newsletter provider rejected the request.");
}
