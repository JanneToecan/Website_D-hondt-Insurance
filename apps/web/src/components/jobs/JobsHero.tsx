import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function JobsHero() {
  const t = useTranslations("Jobs");

  return (
    <PageHero
      src="/images/jobs/open-plan-office-workspace.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={t("intro")}
      // The woman on the right sits at the frame's edge, so the default
      // card-offset (which widens the photo and anchors it left) crops her in
      // half. Fill the viewport at natural framing instead so she stays whole.
      offsetForCard={false}
    />
  );
}
