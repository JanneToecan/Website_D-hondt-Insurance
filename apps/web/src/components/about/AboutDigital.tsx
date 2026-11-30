import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SIDE_COLUMN, SIDE_PHOTO_ASPECT } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

/** "Digitalisering troef": arch photo left, prose + tools CTA right. */
export function AboutDigital() {
  const t = useTranslations("About.digital");

  return (
    <Container className="py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* `-closeup` is pre-cropped to this box's ratio, so the browser scales a
            1597px source down into a ~448px box instead of magnifying a wide
            shot — see docs/asset-manifest.md. */}
        <Photo
          src="/images/about/client-meeting-table-closeup.webp"
          alt={t("image")}
          mask="arch-tr"
          sizes="(min-width: 1024px) 28rem, 100vw"
          className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} lg:justify-self-end`}
        />

        <div className={SIDE_COLUMN}>
          <SectionHeading
            description={
              <p className={`mt-5 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}>
                {t("body")}
              </p>
            }
            actions={<ButtonLink href="/tools">{t("cta")}</ButtonLink>}
          >
            {t("title")}
          </SectionHeading>
        </div>
      </div>
    </Container>
  );
}
