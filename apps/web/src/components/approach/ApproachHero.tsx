import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function ApproachHero() {
  const t = useTranslations("Approach");

  return (
    <PageHero
      src="/images/approach/advisor-client-meeting-desk.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("subtitle")}
      intro={t("intro")}
      imgClassName="object-[50%_30%]"
      // The two women already sit right of centre, so the card doesn't hide
      // them — widening the box would only scale the (already tight) 2.33:1
      // crop up further.
      offsetForCard={false}
    />
  );
}
