/**
 * The four legal pages the footer links to and the forms' consent checkboxes
 * point at. English keys + slugs per the project convention; all copy lives
 * under the `Legal.<key>` translation namespace.
 *
 * Privacy, cookies and MiFID hold **D'hondt Insurance's own published text**,
 * imported verbatim from the live WordPress site (`/privacy-policy/`,
 * `/cookiebeleid/`, `/mifid/`) — it is lawyer-approved wording that already
 * exists, so nothing here was drafted. Section order follows those pages.
 *
 * The text is **Dutch only**, as it is on the live site, so every locale falls
 * back to nl. Translating it is a job for the client's translator, not us.
 *
 * **One paragraph is NOT the imported text** (changed 2026-08-27):
 * `Legal.cookies.sections.analytics` said "Wij maken gebruik van Google
 * Analytics". This site loads no analytics, so that was publishing an untrue
 * claim about visitors' data. It now says no analytical cookies are used —
 * reusing the `tracking` section's own "Momenteel gebruiken wij geen …"
 * construction rather than drafting a new legal claim, and dropping the
 * imported assertion that anonymised analytics may be placed without consent
 * (Belgian DPA / EDPB guidance has moved away from that).
 *
 * If analytics is ever added, this paragraph has to change back **and** the
 * script must be gated on `lib/consent.ts`, which today records a choice that
 * nothing reads. See docs/go-live.md.
 *
 * `disclaimer` has no equivalent on the live site and stays a placeholder.
 */
export type LegalDoc = {
  /** Translation key under `Legal.*` and the URL segment. */
  key: string;
  slug: string;
  /** Section keys in display order, under `Legal.<key>.sections.<section>`. */
  sections: string[];
  /** No source text yet — the page shows a visible "not final" notice. */
  placeholder?: boolean;
};

export const LEGAL_DOCS: LegalDoc[] = [
  {
    key: "privacy",
    slug: "privacy",
    sections: [
      "whoWeAre",
      "processing",
      "processingOnYourBehalf",
      "sharing",
      "security",
      "websiteCookies",
      "socialMedia",
      "yourRights",
      "dataProtectionAuthority",
    ],
  },
  {
    key: "cookies",
    slug: "cookies",
    sections: [
      "whatAreCookies",
      "whyInform",
      "functional",
      "preference",
      "analytics",
      "tracking",
      "acceptOrRefuse",
    ],
  },
  // One continuous document on the live site, with no sub-headings — it renders
  // entirely from the doc-level intro blocks.
  { key: "mifid", slug: "mifid", sections: [] },
  { key: "disclaimer", slug: "disclaimer", sections: [], placeholder: true },
];

export function getLegalDoc(key: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((doc) => doc.key === key);
}
