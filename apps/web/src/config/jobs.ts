/**
 * The open vacancies shown on `/{locale}/jobs`, in the order they appear in the
 * "Join our team" accordion.
 *
 * Only the *stable* data lives here: an English `key` (per project convention —
 * never Dutch identifiers), and the contact point an application is sent to. All
 * displayed copy — the Dutch/English job title, location, contract type, intro
 * and the task/profile/offer bullet lists — lives under the `Jobs.vacancies.<key>`
 * namespace in `translations/*.json` and is read with `t.raw(...)`.
 *
 * Applying opens the `ApplicationModal`, which posts to `/api/applications`.
 * `contactEmail` is no longer where an application is sent — it is the named
 * contact shown on the vacancy, and the submission itself goes to
 * `APPLICATIONS_INBOX`.
 */
export type Vacancy = {
  /** Stable identifier + translation key. English slug, not the Dutch title. */
  key: string;
  /** The named contact shown on the vacancy — not where applications are sent. */
  contactEmail: string;
  /** Optional direct line, shown beside the apply button when present. */
  contactPhone?: string;
};

export const VACANCIES: Vacancy[] = [
  // Added 2026-12-02 on top (Janne; text from "Account Manager Particulieren
  // (m/v)"). Applications go to hr@, as the document asks.
  {
    key: "private-client-account-manager",
    contactEmail: "hr@dhondt-insurance.com",
  },
  {
    key: "account-manager-boar",
    contactEmail: "kurt.dhondt@dhondt-insurance.com",
    contactPhone: "0475 60 78 81",
  },
  {
    key: "claims-handler",
    contactEmail: "mathias.de.croock@dhondt-insurance.com",
  },
  {
    key: "administrative-assistant",
    contactEmail: "info@dhondt-insurance.com",
  },
  {
    key: "internal-sales",
    contactEmail: "info@dhondt-insurance.com",
  },
  {
    key: "sme-portfolio-manager",
    contactEmail: "info@dhondt-insurance.com",
  },
  {
    key: "life-insurance-advisor",
    contactEmail: "hr@dhondt-insurance.com",
  },
  // Last in the list, with a "voor studenten" tag (Janne's "Jobs V2 Stage",
  // 2026-10-20). Its copy also overrides the shared headings, the meta line
  // and the apply label — see `Jobs.vacancies.internship`.
  {
    key: "internship",
    contactEmail: "hr@dhondt-insurance.com",
  },
];
