import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function ClaimHero() {
  const t = useTranslations("Claim");

  // Eyebrow matches the other page heroes (Janne left it off this frame by
  // mistake). Photo is a stand-in from the home set until a dedicated claim
  // photo lands.
  return (
    <PageHero
      src="/images/approach/advisor-client-meeting-desk.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={t("intro")}
      imgClassName="object-[50%_30%]"
      // Same photo as the Approach hero: the two women sit right of centre, so
      // keep the box at viewport width (don't widen for the card) — otherwise the
      // subject shifts right and the tight 2.33:1 crop scales up further.
      offsetForCard={false}
    />
  );
}
