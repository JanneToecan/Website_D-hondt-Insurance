import { useTranslations } from "next-intl";
import { PageHero } from "@/components/layout/PageHero";

export function ContactHero() {
  const t = useTranslations("Contact");

  return (
    <PageHero
      src="/images/contact/employee-headset-call-center.webp"
      alt={t("heroImage")}
      title={t("title")}
      eyebrow={t("eyebrow")}
      intro={t("intro")}
      imgClassName="object-[50%_25%]"
    />
  );
}
