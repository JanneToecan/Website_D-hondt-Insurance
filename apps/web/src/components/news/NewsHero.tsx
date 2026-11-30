import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function NewsHero() {
  const t = useTranslations("News");

  return (
    <PageHero
      src="/images/news/client-handover-brochure-reception.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={t("intro")}
      // Fill the viewport at natural framing (no card-offset widening) so the
      // subject isn't cropped — flip to the default if the framing wants it.
      offsetForCard={false}
    />
  );
}
