/**
 * Wire types for the site's own form endpoints (`app/api/*`).
 *
 * These used to be generated from a FastAPI backend's OpenAPI schema into
 * `packages/api-client`. That backend is gone: the client does not want a
 * separate service, so the forms now post to route handlers inside this app,
 * which send the mail and file the metadata in SharePoint.
 *
 * Field names stay **snake_case** — that was already the wire format the forms
 * map their camelCase inputs to, and keeping it meant not rewriting all four
 * form components for a rename that changes nothing.
 */

/** Every payload carries the visitor's locale so the mail can be written in it. */
type Base = {
  locale: string;
  /**
   * Kept in the contract but unused: reCAPTCHA has no keys yet and v2 vs v3 is
   * still undecided. The routes accept null while `CAPTCHA_ENABLED` is unset.
   */
  captcha_token?: string | null;
};

/**
 * A file, base64-encoded. It travels in the JSON body rather than as multipart
 * because the route hands it straight to Microsoft Graph, which wants bytes
 * either way.
 */
export type FileUpload = { filename: string; content_type: string; data: string };

export type ContactPayload = Base & {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company?: string | null;
  activity?: string | null;
  vat?: string | null;
  street?: string | null;
  postal_code?: string | null;
  city?: string | null;
  message: string;
  attachments?: FileUpload[];
};

export type ClaimPayload = Base & {
  company?: string | null;
  /** The claimant's main activity ("Hoofdactiviteit"), free text. Named
   *  `sector` from when it was a sector list, to keep the SharePoint column. */
  sector?: string | null;
  vat?: string | null;
  street?: string | null;
  postal_code?: string | null;
  city?: string | null;
  insured_first_name: string;
  insured_last_name: string;
  email: string;
  /** Photos of the damage and the like, mailed along with the claim. */
  attachments?: FileUpload[];
  phone: string;
  message: string;
};

export type ApplicationPayload = Base & {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  /** null is the spontaneous application — a real answer, not missing data. */
  vacancy_key?: string | null;
  available_from?: string | null;
  street: string;
  postal_code: string;
  city: string;
  highest_diploma: string;
  motivation: string;
  consent: boolean;
  /** The CV, or null when the applicant attached nothing. */
  cv?: FileUpload | null;
};

export type SubscribePayload = Base & {
  email: string;
  consent: boolean;
};

/** What the claim, contact and application routes answer with. */
export type SubmissionAck = {
  /** Shown to the visitor so they can quote it when they phone. */
  reference: string;
};

export type NewsletterAck = {
  /**
   * `pending` — the provider sent a confirmation mail.
   * `already_confirmed` — this address is already on the list, so no mail is
   * coming and telling them to check their inbox would be a lie.
   */
  status: "pending" | "already_confirmed";
};
