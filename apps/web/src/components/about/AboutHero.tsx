import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function AboutHero() {
  const t = useTranslations("About");

  return (
    <PageHero
      src="/images/about/team-container-terminal.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={t("intro")}
    />
  );
}
