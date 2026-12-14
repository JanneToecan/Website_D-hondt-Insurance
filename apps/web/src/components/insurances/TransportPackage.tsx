import { useTranslations } from "next-intl";
import type { Audience } from "@/config/audiences";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";

/** Featured "Transport Insurance Package" block: photo + copy + Meer info. */
export function TransportPackage({ audience }: { audience: Audience }) {
  const t = useTranslations("InsurancesPage.transport");

  return (
    <Container className={`grid items-center gap-12 ${SECTION_Y} lg:grid-cols-2`}>
      <Photo
        src="/images/insurances/truck-winter-highway-logistics.webp"
        alt={t("image")}
        mask="none"
        sizes="(min-width: 1024px) 32rem, 100vw"
        // Circular arch at 40% of the height (32% of the width on 5:4); the
        // plain arch-tr mask would make an ellipse on a box this wide.
        className="aspect-[5/4] w-full max-w-lg rounded-tr-[32%_40%]"
      />
      <div>
        <SectionHeading
          description={
            <p className={`mt-5 max-w-md ${BODY_TEXT} text-brand-ink`}>{t("body")}</p>
          }
          actions={
            <ButtonLink href={`/${audience}/insurances/transport`}>
              {t("cta")}
            </ButtonLink>
          }
        >
          {t("title")}
        </SectionHeading>
      </div>
    </Container>
  );
}
