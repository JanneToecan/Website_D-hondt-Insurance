import { useTranslations } from "next-intl";
import { ABOUT_FRAME } from "@/components/about/AboutFrame";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SIDE_COLUMN, SIDE_PHOTO_ASPECT } from "@/components/ui/textWidths";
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

  return (
    <section className="bg-brand-sky-soft">
      <div
        className={`${ABOUT_FRAME} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-28`}
      >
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

        <Photo
          src="/images/jobs/team-working-office-desk.webp"
          alt={t("image")}
          mask="arch-tl"
          sizes="(min-width: 1024px) 28rem, 100vw"
          className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} lg:w-md`}
        />
      </div>
    </section>
  );
}
