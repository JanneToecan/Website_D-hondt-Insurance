import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * "Uit de praktijk": one recognisable example under a business insurance's
 * tabs (client request, 2026-11-28). The copy lives at
 * `InsuranceDetail.<key>.practice`; a page without one shows nothing.
 * Not drawn in Figma yet, so it uses the site's plain section heading.
 */
export function InsurancePractice({ insuranceKey }: { insuranceKey: string }) {
  const t = useTranslations("InsuranceDetail");
  if (!t.has(`${insuranceKey}.practice`)) return null;

  return (
    <section className="bg-white">
      <div className={`${SECTOR_CONTAINER} py-20 lg:py-24`}>
        <SectionHeading
          description={
            <p className={`mt-5 max-w-[52rem] leading-relaxed ${BODY_TEXT} text-brand-ink`}>
              {t(`${insuranceKey}.practice`)}
            </p>
          }
        >
          {t("practiceHeading")}
        </SectionHeading>
      </div>
    </section>
  );
}
