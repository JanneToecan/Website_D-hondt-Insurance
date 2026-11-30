import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";
import type { Audience } from "@/config/audiences";

export function ToolsHero({ audience }: { audience: Audience }) {
  const t = useTranslations("Tools");
  // The shared intro names Mobility and Toecan, which Particulier does not list.
  const intro = audience === "personal" ? t("personal.intro") : t("intro");

  return (
    <PageHero
      src="/images/tools/client-meeting-laptop.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={intro}
      // 65% rather than the default 35%: the meeting sits low in the frame, so
      // pulling the crop down trades ceiling tiles for the laptop and the table
      // edge. Below ~60% the laptop clips against the bottom of the band.
      imgClassName="object-[50%_65%]"
    />
  );
}
