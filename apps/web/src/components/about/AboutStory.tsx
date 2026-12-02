import { useTranslations } from "next-intl";
import { ABOUT_FRAME } from "@/components/about/AboutFrame";
import { ABOUT_FIGURES } from "@/config/leadership";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * "Internationaal verhaal" on a full-width band in the pale sky tint (Janne,
 * 2026-12-01): the text on the left, starting on the same left edge as the
 * hero card above, and the office photo on the right, inside the band and
 * clear of its edges. The photo keeps its drawn shape and size (the side
 * photo's 392:374 at max-w-md, top-left arch). On a phone the photo follows
 * the text. Same centred frame as the rest of the page (AboutFrame).
 *
 * The photo is the walking colleague blurred on purpose (meeting 2026-10-19).
 */
export function AboutStory() {
  const t = useTranslations("About.story");
  const figures = useTranslations("About.figures");

  return (
    <section className="bg-brand-sky-soft">
      <div
        className={`${ABOUT_FRAME} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-28`}
      >
        <SectionHeading
          description={
            <p
              className={`mt-6 whitespace-pre-line ${BODY_TEXT} leading-relaxed text-brand-ink`}
            >
              {t("body")}
            </p>
          }
        >
          {t("title")}
        </SectionHeading>

        <ul className="space-y-6 lg:translate-x-[100px] lg:translate-y-[1.5rem]">
          {ABOUT_FIGURES.map((figure) => (
            <li
              key={figure.key}
              className="grid grid-cols-[4.5rem_1fr] items-end gap-x-3"
            >
              <span className="-mb-[0.2em] text-right text-5xl font-bold leading-none tabular-nums text-brand-navy">
                {figure.value}
              </span>
              <span className="border-b-2 border-brand-navy pb-2 pr-8 text-base font-semibold uppercase tracking-wide text-brand-navy">
                {figures(figure.key)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
