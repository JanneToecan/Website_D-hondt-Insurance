import "server-only";

/**
 * Server-only configuration. Nothing here is `NEXT_PUBLIC_`, so none of it is
 * inlined into the browser bundle — which is the whole reason the form logic
 * runs in route handlers rather than being posted straight from the page.
 *
 * Set these on the Combell Node.js instance. `pnpm dev` reads them from
 * `apps/web/.env.local` (see `.env.example`).
 */

const isProduction = process.env.NODE_ENV === "production";

/** Throws at call time, not import time, so a missing var fails one route, not the build. */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `${name} is not set. The form routes need it — see apps/web/.env.example.`,
    );
  }
  return value;
}

function optional(name: string, fallback = ""): string {
  return process.env[name] ?? fallback;
}

/**
 * The two dev-only modes below let the whole submission flow be exercised with
 * no Combell mailbox and no SharePoint tenant. Both are **refused in
 * production**: a misconfigured live site that silently printed claims to a log
 * instead of mailing them would look exactly like a working site.
 */
function refuseInProduction(name: string, value: string): void {
  if (isProduction) {
    throw new Error(
      `${name}=${value} is a development-only setting and must not be used in production. ` +
        `Set real credentials — see apps/web/.env.example.`,
    );
  }
}

/**
 * How mail is delivered:
 * - `smtp`    — a mailbox with a password (default whenever `SMTP_HOST` is set).
 * - `graph`   — Microsoft Graph, as the app registration. For a Microsoft 365
 *               mailbox that cannot sign in with a password, which a shared
 *               mailbox never can. Must be asked for explicitly.
 * - `console` — writes the rendered mail to the terminal and to
 *               `.mail-preview/`. No account, no network, no install.
 * - `ethereal`— a throwaway SMTP inbox from nodemailer, so the mail makes a
 *               real SMTP round trip and is viewable on a web page. Needs
 *               network access but no signup.
 */
export type MailTransport = "smtp" | "graph" | "console" | "ethereal";

export function mailTransport(): MailTransport {
  const explicit = optional("MAIL_TRANSPORT").toLowerCase();
  if (explicit === "console" || explicit === "ethereal") {
    refuseInProduction("MAIL_TRANSPORT", explicit);
    return explicit;
  }
  if (explicit === "smtp" || explicit === "graph") return explicit;
  // Unset: fall back to console in dev so a fresh clone can submit a form with
  // no configuration at all. In production the absence of SMTP_HOST is an error
  // raised by mailConfig(), not a silent downgrade.
  if (!process.env.SMTP_HOST && !isProduction) return "console";
  return "smtp";
}

export const mailConfig = () => ({
  host: required("SMTP_HOST"),
  port: Number(optional("SMTP_PORT", "587")),
  /** Combell's SMTP is STARTTLS on 587; 465 is implicit TLS. */
  secure: optional("SMTP_PORT", "587") === "465",
  user: required("SMTP_USER"),
  password: required("SMTP_PASSWORD"),
  /** Must be an address on the authenticated domain or Combell will reject it. */
  from: required("MAIL_FROM"),
});

/**
 * The mailbox the `graph` transport sends from: the address inside `MAIL_FROM`.
 * Only the address counts there — Exchange shows the mailbox's own display
 * name, whatever name `MAIL_FROM` carries.
 */
export function graphMailbox(): string {
  const from = required("MAIL_FROM");
  return (/<([^>]+)>/.exec(from)?.[1] ?? from).trim();
}

/** The inboxes. Defaulted so the dev modes work with no configuration. */
export const mailRecipients = () => ({
  from: optional("MAIL_FROM", "D'hondt Insurance <website@dhondt-insurance.com>"),
  claimsTo: optional("CLAIMS_INBOX", "schade@dhondt-insurance.com"),
  contactTo: optional("CONTACT_INBOX", "info@dhondt-insurance.com"),
  applicationsTo: optional("APPLICATIONS_INBOX", "hr@dhondt-insurance.com"),
});

/**
 * SharePoint filing:
 * - `live`    — write to Graph for real.
 * - `dry-run` — log the exact list + fields that *would* be written and save
 *               CVs to `.sharepoint-dryrun/`. Proves the column mapping and the
 *               CV handling without a tenant.
 * - `off`     — skip filing entirely; the mail still goes.
 */
export type SharePointMode = "off" | "dry-run" | "live";

export function sharePointMode(): SharePointMode {
  const mode = optional("SHAREPOINT_MODE", "off").toLowerCase();
  if (mode === "live") return "live";
  if (mode === "dry-run") {
    refuseInProduction("SHAREPOINT_MODE", mode);
    return "dry-run";
  }
  return "off";
}

/** The app registration. Shared by SharePoint filing and the `graph` mail transport. */
export const graphCredentials = () => ({
  tenantId: required("MS_TENANT_ID"),
  clientId: required("MS_CLIENT_ID"),
  clientSecret: required("MS_CLIENT_SECRET"),
});

/** From `GET /sites/{hostname}:/sites/{path}` — see docs/sharepoint.md. */
export const sharePointSiteId = () => required("SHAREPOINT_SITE_ID");

/**
 * Target ids are read separately from the credentials because `dry-run` has to
 * name the destination without any of them existing — calling
 * `graphCredentials()` there would throw on `MS_TENANT_ID` before anything printed.
 */
export const cvDriveId = () =>
  optional("SHAREPOINT_CV_DRIVE_ID", "(CV library — id not set)");
export const listIds = () => ({
  claims: optional("SHAREPOINT_CLAIMS_LIST_ID", "(claims list — id not set)"),
  contact: optional("SHAREPOINT_CONTACT_LIST_ID", "(contact list — id not set)"),
  // `JOBS`, not `APPLICATIONS`: Combell caps a variable name at 30 characters
  // and silently cut the longer name's last letter off.
  applications: optional("SHAREPOINT_JOBS_LIST_ID", "(applications list — id not set)"),
});

/**
 * Newsletter goes to a mail platform, which owns the double opt-in. All four
 * are read without `required()` so the route can answer a clean 503 rather than
 * throwing — the provider account may simply not exist yet.
 */
export const newsletterConfig = () => ({
  apiKey: optional("NEWSLETTER_API_KEY"),
  listId: optional("NEWSLETTER_LIST_ID"),
  /** The provider's confirmation-mail template. */
  templateId: optional("NEWSLETTER_TEMPLATE_ID"),
  /** Where the confirmation link lands once clicked. */
  redirectUrl: optional("NEWSLETTER_REDIRECT_URL"),
});
