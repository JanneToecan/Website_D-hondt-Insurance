/**
 * Cookie consent, stored per visitor in localStorage.
 *
 * localStorage is right here (unlike the admin's language, which needs to be
 * known server-side): consent gates client-side scripts, and nothing is rendered
 * differently on the server because of it.
 *
 * Today the site loads no analytics or marketing scripts at all — the YouTube
 * embeds on /tools already use youtube-nocookie precisely because there was no
 * banner. So this records a choice and gives future scripts something to check,
 * rather than switching anything on yet.
 */
export const CONSENT_STORAGE_KEY = "dhondt_cookie_consent";

/**
 * Bump when the categories change. A stored choice against an older version is
 * treated as absent, so people are asked again rather than silently opted into
 * something they never saw.
 */
export const CONSENT_VERSION = 1;

export type ConsentCategories = {
  /** Always true — the site cannot function without these, so they are not
   * offered as a choice, only disclosed. */
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export type StoredConsent = {
  version: number;
  decidedAt: string;
  categories: ConsentCategories;
};

export const ACCEPT_ALL: ConsentCategories = { necessary: true, analytics: true, marketing: true };
export const REJECT_ALL: ConsentCategories = { necessary: true, analytics: false, marketing: false };

/** Fired when consent is written, so a component subscribed via
 * `useSyncExternalStore` re-reads without polling. */
const CONSENT_EVENT = "dhondt:consent";

/**
 * The store half of `useSyncExternalStore`. Returns the **raw string**, not a
 * parsed object: the snapshot has to be referentially stable between renders,
 * and a fresh object each call would spin React forever.
 */
export function getConsentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Server render has no localStorage; null means "not decided yet", which is
 * also why the banner renders nothing until the client snapshot arrives. */
export function getConsentServerSnapshot(): string | null {
  return null;
}

export function subscribeToConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, onChange);
  // Another tab deciding should settle this one too.
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function parseConsent(raw: string | null): StoredConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredConsent;
    return parsed?.version === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

export function readConsent(): StoredConsent | null {
  return parseConsent(getConsentSnapshot());
}

export function writeConsent(categories: ConsentCategories): StoredConsent {
  const stored: StoredConsent = {
    version: CONSENT_VERSION,
    // Under GDPR you must be able to show when consent was given, so the
    // timestamp is part of the record rather than a nicety.
    decidedAt: new Date().toISOString(),
    categories,
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // A visitor blocking storage still gets the rest of the session honoured;
    // they will simply be asked again next time.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
  return stored;
}
