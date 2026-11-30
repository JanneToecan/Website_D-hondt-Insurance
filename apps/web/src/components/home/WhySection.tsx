import { useTranslations } from "next-intl";
import type { Audience } from "@/config/audiences";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_BOTTOM } from "@/components/ui/spacing";

export function WhySection({ audience }: { audience: Audience }) {
  const t = useTranslations("Home.why");

  // items-end: the heading/body/button block sits flush with the bottom of the
  // photo beside it (per the designer).
  return (
    <Container className={`grid items-end gap-12 ${SECTION_BOTTOM} pt-28 lg:grid-cols-2 lg:pt-32`}>
      <Photo
        src="/images/home/open-office-plants.webp"
        alt={t("image")}
        mask="arch-tr"
        sizes="(min-width: 1024px) 28rem, 100vw"
        className="mx-auto aspect-square w-4/5 max-w-md sm:w-full"
      />
      <div className="max-w-md">
        <SectionHeading
          description={<p className={`mt-5 ${BODY_TEXT} text-brand-ink`}>{t(audience === "personal" ? "personalBody" : "body")}</p>}
          actions={<ButtonLink href="/approach">{t("cta")}</ButtonLink>}
        >
          {t("eyebrow")}
        </SectionHeading>
      </div>
    </Container>
  );
}
