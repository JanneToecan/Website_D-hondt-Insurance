"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales } from "@/i18n/routing";

/**
 * Compact language dropdown (shows the active locale; opens the full list).
 * `tone` colors the trigger: navy on the light header, white in the navy mobile
 * drawer. The dropdown itself stays a white floating menu in both.
 */
export function LocaleSwitcher({ tone = "navy" }: { tone?: "navy" | "light" }) {
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language"
        className={`flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider hover:opacity-70 ${
          tone === "light" ? "text-white" : "text-brand-navy"
        }`}
      >
        {active.toUpperCase()}
        <svg
          viewBox="0 0 12 12"
          className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          aria-hidden="true"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open ? (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          <ul
            role="listbox"
            className="absolute right-0 z-50 mt-2 min-w-[3.75rem] overflow-hidden rounded-lg border border-brand-line bg-white py-1 shadow-lg"
          >
            {locales.map((locale) => (
              <li key={locale}>
                <button
                  type="button"
                  onClick={() => {
                    router.replace(pathname, { locale });
                    setOpen(false);
                  }}
                  className={`block w-full px-3 py-1.5 text-left text-xs uppercase tracking-wider ${
                    locale === active
                      ? "font-bold text-brand-navy"
                      : "text-brand-muted hover:bg-brand-sky-soft hover:text-brand-navy"
                  }`}
                >
                  {locale.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
