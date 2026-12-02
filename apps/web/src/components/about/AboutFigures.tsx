import { useTranslations } from "next-intl";
import { ABOUT_FIGURES } from "@/config/leadership";
import { AboutFrame } from "@/components/about/AboutFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * "Enkele cijfers": the heading sits at the page's left edge while the
 * number/label rows stay centred on the page. The `[1fr_auto_1fr]` grid does
 * that — the equal outer tracks keep the middle one centred regardless of how
 * wide the heading runs (same trick as JobsTeaser).
 */
export function AboutFigures() {
  const t = useTranslations("About.figures");

  // Its own top padding: the "Internationaal verhaal" band above ends flush
  // (2026-12-01).
  return (
    <AboutFrame className="py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-8">
        <SectionHeading>{t("title")}</SectionHeading>

        <ul className="space-y-6">
          {ABOUT_FIGURES.map((figure) => (
            <li
              key={figure.key}
              className="grid grid-cols-[4.5rem_1fr] items-end gap-x-3"
            >
              {/* `items-end` puts the number's line box on the label's rule; the
                  negative margin takes up the descender space `leading-none`
                  still leaves under the digits, so they sit *on* the rule. */}
              <span className="-mb-[0.2em] text-right text-5xl font-bold leading-none tabular-nums text-brand-navy">
                {figure.value}
              </span>
              {/* pr-8 widens the auto-sized track past the longest label, so every
                  rule runs a little beyond its text rather than stopping at it. */}
              <span className="border-b-2 border-brand-navy pb-2 pr-8 text-base font-semibold uppercase tracking-wide text-brand-navy">
                {t(figure.key)}
              </span>
            </li>
          ))}
        </ul>

        {/* Balances the first track so the figures stay page-centred, as
            originally designed (Janne, 2026-12-02). */}
        <div aria-hidden className="hidden lg:block" />

      </div>
    </AboutFrame>
  );
}
