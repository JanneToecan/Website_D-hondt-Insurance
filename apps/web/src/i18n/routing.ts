import { defineRouting } from "next-intl/routing";

/** All supported locales. `nl` is the default (Flanders / Brugge HQ). */
export const locales = ["nl", "fr", "en", "de", "ro", "pl", "es"] as const;
export const defaultLocale = "nl" satisfies (typeof locales)[number];
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Always show the locale prefix, e.g. /nl/..., /fr/...
  localePrefix: "always",
});
