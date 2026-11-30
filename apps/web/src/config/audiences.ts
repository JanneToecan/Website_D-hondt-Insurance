/**
 * The two audiences the site serves.
 *
 * These English identifiers are used throughout the code AND as the URL segment:
 *   /{locale}/{audience}/...   e.g. /nl/business, /fr/personal
 *
 * The user-facing Dutch/localized labels ("Ondernemer", "Wonen & Leven", …) live
 * exclusively in the translation message files — never as code literals.
 */
export const AUDIENCES = ["business", "personal"] as const;

export type Audience = (typeof AUDIENCES)[number];

export const DEFAULT_AUDIENCE: Audience = "business";

/** Type guard for validating a raw URL segment against the allowed audiences. */
export function isAudience(value: string): value is Audience {
  return (AUDIENCES as readonly string[]).includes(value);
}
