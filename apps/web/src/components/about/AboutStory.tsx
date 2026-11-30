import { useTranslations } from "next-intl";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SIDE_COLUMN, SIDE_PHOTO_ASPECT } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * "Internationaal verhaal": the prose sits centred on the page, with a photo
 * inside the office (the walking colleague blurred on purpose; meeting
 * 2026-10-19) to its right, bleeding off the viewport edge (hence no
 * <Container>). The `[1fr_auto_1fr]` grid keeps the middle column page-centred
 * — the leading spacer track balances the one the photo sits in.
 */
export function AboutStory() {
  const t = useTranslations("About.story");

  return (
    <section className="py-20 lg:py-28">
      <div className="grid items-center gap-12 px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-16 lg:px-0">
        {/* Balances the photo's track so the prose stays page-centred. */}
        <div aria-hidden className="hidden lg:block" />

        <div className={SIDE_COLUMN}>
          <SectionHeading
            description={
              <p className={`mt-5 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}>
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
          sizes="(min-width: 1024px) 28rem, 100vw"
          className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} lg:justify-self-end`}
        />
      </div>
    </section>
  );
}
