import { useTranslations } from "next-intl";
import { BUSINESS_INSURANCES } from "@/config/insurances";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { SECTION_Y } from "@/components/ui/spacing";
import { BODY_TEXT } from "@/components/ui/typography";
import { ProductCard } from "@/components/sectors/ProductDetail";

/**
 * The sections of a sector page after its intro (client proposal, 2026-11-28):
 * the sector's challenges and the insurances that fit.
 * Not drawn in Figma yet, so they reuse the site's existing pieces: the
 * Approach page's numbered steps and the sector product cards.
 */

/** "De uitdagingen in uw sector": three numbered items side by side. */
export function SectorChallenges({
  sectorKey,
  challenges,
}: {
  sectorKey: string;
  challenges: string[];
}) {
  const t = useTranslations("SectorProfile");
  return (
    <section className="bg-brand-sky-soft">
      <div className={`${SECTOR_CONTAINER} pt-12 pb-20 lg:pt-16 lg:pb-28`}>
        <SectionHeading allowWordBreaks={false}>
          {t("challengesHeading")}
        </SectionHeading>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16 lg:gap-14">
          {challenges.map((key, i) => (
            <li key={key} className="grid grid-cols-[3rem_1fr] gap-x-2">
              <span className="text-4xl font-bold leading-none text-brand-steel">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold uppercase leading-tight tracking-wide text-brand-navy">
                  {t(`${sectorKey}.challenges.${key}.title`)}
                </h3>
                <p className={`mt-3 ${BODY_TEXT} text-brand-ink`}>
                  {t(`${sectorKey}.challenges.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
/** "Passende verzekeringen": a card per insurance, linking to its own page. */
export function SectorInsurances({ insurances }: { insurances: string[] }) {
  const t = useTranslations("SectorProfile");
  const labels = useTranslations("Insurances");
  const items = insurances
    .map((key) => BUSINESS_INSURANCES.find((i) => i.key === key))
    .filter((i) => i !== undefined);

  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <SectionHeading allowWordBreaks={false}>
          {t("insurancesHeading")}
        </SectionHeading>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {items.map((insurance, i) => {
            const title = labels(`${insurance.key}.label`);
            return (
              <ProductCard
                key={insurance.key}
                index={i + 1}
                href={`/business/insurances/${insurance.slug}`}
                title={title}
                teaser={labels(`${insurance.key}.teaser`)}
                moreLabel={t("moreAbout", { title })}
                tone="white"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
