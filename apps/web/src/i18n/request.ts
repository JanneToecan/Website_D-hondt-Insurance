import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

type Messages = Record<string, unknown>;

/**
 * Deep-merge two message trees, with `override` winning over `base`.
 * Used to fall back to the default locale for any key a translator
 * hasn't filled in yet, instead of rendering the raw key path.
 */
function deepMerge(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const existing = result[key];
    if (
      existing &&
      typeof existing === "object" &&
      !Array.isArray(existing) &&
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      result[key] = deepMerge(existing as Messages, value as Messages);
    } else {
      result[key] = value;
    }
  }
  return result;
}

async function loadMessages(locale: string): Promise<Messages> {
  return (await import(`../../translations/${locale}.json`)).default;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  // Author content in the default locale (nl); other locales inherit any
  // key the translator hasn't provided yet. Keeps the site coherent while
  // translations are filled in incrementally.
  const defaultMessages = await loadMessages(routing.defaultLocale);
  const messages =
    locale === routing.defaultLocale
      ? defaultMessages
      : deepMerge(defaultMessages, await loadMessages(locale));

  return { locale, messages };
});
