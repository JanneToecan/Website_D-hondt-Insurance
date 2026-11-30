import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function AboutHero() {
  const t = useTranslations("About");
  // The intro is three paragraphs: only the first fits the hero card, the
  // others continue below it (see PageHero's `continuation`).
  const [lead, ...rest] = t("intro").split(/\n\s*\n/);

  return (
    <PageHero
      src="/images/about/team-container-terminal.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={lead}
      continuation={rest}
    />
  );
}
