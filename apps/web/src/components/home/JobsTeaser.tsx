import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROSE_COLUMN } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";

/** `className` lets a host page tint the band (Over ons runs it on brand-sky). */
export function JobsTeaser({ className = "" }: { className?: string }) {
  const t = useTranslations("Home.jobs");

  return (
    <section className={`${SECTION_Y} ${className}`}>
      {/* Text column uses the same cap as the hero (PROSE_COLUMN); the middle track
          hugs it, so the square side photos stay capped and the surplus width on
          wide screens becomes outer whitespace instead of stretching anything. */}
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-20">
        <Photo
          src="/images/home/coffee-break-chat.webp"
          alt={t("imageLeft")}
          mask="arch-tr"
          sizes="(min-width: 1024px) 28vw, 100vw"
          className="mx-auto aspect-square w-4/5 max-w-md lg:w-full lg:justify-self-end"
        />

        <div className={`mx-auto w-full ${PROSE_COLUMN} px-6 lg:px-0`}>
          <SectionHeading
            description={
              <p className={`mt-5 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}>{t("body")}</p>
            }
            actions={<ButtonLink href="/jobs">{t("cta")}</ButtonLink>}
          >
            {t("title")}
          </SectionHeading>
        </div>

        <Photo
          src="/images/home/foosball-game-office.webp"
          alt={t("imageRight")}
          mask="arch-bl"
          sizes="(min-width: 1024px) 28vw, 100vw"
          className="mx-auto aspect-square w-4/5 max-w-md lg:w-full lg:justify-self-start"
        />
      </div>
    </section>
  );
}
