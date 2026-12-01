import { useTranslations } from "next-intl";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * "Internationaal verhaal" as a full-bleed spread on the pale sky tint
 * (Janne, 2026-12-01: "high end"): the text on the left, starting on the same
 * left edge as the hero card above, and the office photo filling the right
 * half from edge to edge, opened by the site's top-left arch. On a phone the
 * photo follows the text, full width.
 *
 * The photo is the walking colleague blurred on purpose (meeting 2026-10-19).
 */
export function AboutStory() {
  const t = useTranslations("About.story");

  return (
    <section className="overflow-hidden bg-brand-sky-soft">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-stretch">
        <div className="self-center px-6 py-16 sm:px-10 sm:py-20 lg:py-32 lg:pr-16 lg:pl-20">
          <SectionHeading
            description={
              <p
                className={`mt-6 max-w-[32rem] whitespace-pre-line ${BODY_TEXT} leading-relaxed text-brand-ink`}
              >
                {t("body")}
              </p>
            }
          >
            {t("title")}
          </SectionHeading>
        </div>

        <Photo
          src="/images/jobs/team-working-office-desk.webp"
          alt={t("image")}
          mask="arch-tl"
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[36rem]"
        />
      </div>
    </section>
  );
}
