/**
 * The public form endpoints, served by this app's own route handlers.
 *
 * Each one sends a mail and files the submission's metadata in SharePoint;
 * nothing is stored by the site itself. See `app/api/*` for the server side and
 * `lib/server/` for the mail and Graph plumbing.
 */
import type {
  ApplicationPayload,
  ClaimPayload,
  ContactPayload,
  NewsletterAck,
  SubmissionAck,
  SubscribePayload,
} from "./types";
import { postJson } from "./client";

export type {
  ApplicationPayload,
  ClaimPayload,
  ContactPayload,
  NewsletterAck,
  SubmissionAck,
  SubscribePayload,
};

export function submitClaim(payload: ClaimPayload): Promise<SubmissionAck> {
  return postJson<SubmissionAck>("/claims", payload);
}

export function submitContactMessage(payload: ContactPayload): Promise<SubmissionAck> {
  return postJson<SubmissionAck>("/contact", payload);
}

export function submitApplication(payload: ApplicationPayload): Promise<SubmissionAck> {
  return postJson<SubmissionAck>("/applications", payload);
}

/**
 * Hands the address to the mail platform, which owns the double opt-in: it
 * sends the confirmation mail, records the consent and runs the unsubscribe
 * link. The site no longer has a subscriber list of its own — doing opt-in
 * properly needs a datastore, and there is none.
 */
export function subscribeToNewsletter(payload: SubscribePayload): Promise<NewsletterAck> {
  return postJson<NewsletterAck>("/newsletter", payload);
}
