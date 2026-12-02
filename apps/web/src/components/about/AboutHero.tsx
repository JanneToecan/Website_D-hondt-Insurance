import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function AboutHero() {
  const t = useTranslations("About");
  // The intro is three paragraphs: only the first fits the hero card, the
  // others continue below it (see PageHero's `continuation`).
  const [lead, ...rest] = t("intro").split(/\n\s*\n/);

  return (
    <PageHero
      src="/images/about/team-reach-stacker.webp"
      // The team photo of 2026-12-02 is taller (2576×1145) than the strip it
      // fills, so the crop sits high enough to keep the top row's heads in.
      imgClassName="object-[50%_22%]"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={lead}
      continuation={rest}
    />
  );
}
