"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BODY_TEXT } from "@/components/ui/typography";
import {
  ACCEPT_ALL,
  REJECT_ALL,
  getConsentServerSnapshot,
  getConsentSnapshot,
  parseConsent,
  subscribeToConsent,
  writeConsent,
  type ConsentCategories,
} from "@/lib/consent";

/**
 * GDPR cookie consent. Mandatory for a Belgian site (see README), and it has to
 * be a real choice: **reject is as prominent as accept**, and nothing
 * non-essential is switched on before a decision. A pre-ticked box or a
 * hidden-away reject is exactly what regulators pull people up on.
 *
 * The stored choice is read through `useSyncExternalStore`, which is what this
 * actually is: a subscription to an external store. It also keeps the server
 * snapshot (null) separate from the client one, so nothing flashes at a visitor
 * who already decided, and a choice made in another tab settles this one too.
 */
export function CookieBanner() {
  const t = useTranslations("Cookies");
  const [showDetail, setShowDetail] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const stored = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  function decide(categories: ConsentCategories) {
    // Writing dispatches the event the subscription listens for, so the banner
    // disappears without any local state of its own.
    writeConsent(categories);
  }

  if (parseConsent(stored) !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t("title")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-white shadow-[0_-8px_24px_rgba(14,20,70,0.12)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-5 lg:px-12">
        <div className="lg:flex lg:items-start lg:gap-10">
          <div className="lg:flex-1">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
              {t("title")}
            </p>
            <p className={`mt-2 max-w-2xl ${BODY_TEXT} text-brand-ink`}>
              {t.rich("body", {
                link: (chunks) => (
                  <Link
                    href="/cookies"
                    className="font-medium text-brand-navy underline underline-offset-2"
                  >
                    {chunks}
                  </Link>
                ),
              })}
            </p>
          </div>

          {/* Stacked full-width on a phone, where three pills wrapped unevenly. */}
          <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 lg:mt-0">
            <button
              type="button"
              onClick={() => decide(REJECT_ALL)}
              className="rounded-full border border-brand-navy px-5 py-2 text-sm font-semibold uppercase tracking-wide text-brand-navy transition-colors hover:bg-brand-sky-soft"
            >
              {t("rejectAll")}
            </button>
            <button
              type="button"
              onClick={() => decide(ACCEPT_ALL)}
              className="rounded-full bg-brand-navy px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy-soft"
            >
              {t("acceptAll")}
            </button>
            <button
              type="button"
              onClick={() => setShowDetail((v) => !v)}
              aria-expanded={showDetail}
              className="text-sm font-medium text-brand-navy underline underline-offset-2"
            >
              {t("preferences")}
            </button>
          </div>
        </div>

        {showDetail ? (
          <div className="mt-5 border-t border-brand-line pt-5">
            <Category
              label={t("categories.necessary.label")}
              description={t("categories.necessary.description")}
              checked
              disabled
            />
            <Category
              label={t("categories.analytics.label")}
              description={t("categories.analytics.description")}
              checked={analytics}
              onChange={setAnalytics}
            />
            <Category
              label={t("categories.marketing.label")}
              description={t("categories.marketing.description")}
              checked={marketing}
              onChange={setMarketing}
            />
            <button
              type="button"
              onClick={() => decide({ necessary: true, analytics, marketing })}
              className="mt-4 rounded-full bg-brand-navy px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy-soft"
            >
              {t("saveChoice")}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Category({
  label,
  description,
  checked,
  disabled = false,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-3 py-2">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-1 h-4 w-4 accent-brand-navy disabled:opacity-60"
      />
      <span>
        <span className="text-sm font-semibold text-brand-navy">{label}</span>
        <span className={`block ${BODY_TEXT} text-brand-slate`}>{description}</span>
      </span>
    </label>
  );
}
