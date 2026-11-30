import { useTranslations } from "next-intl";
import { BUSINESS_INSURANCES } from "@/config/insurances";
import type { SectorProfile } from "@/config/sectors";
import { ButtonLink, PILL } from "@/components/ui/ButtonLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { SECTION_Y } from "@/components/ui/spacing";
import { BODY_TEXT } from "@/components/ui/typography";
import { ProductCard } from "@/components/sectors/ProductDetail";

/**
 * The sections of a sector page after its intro (client proposal, 2026-11-28):
 * the sector's challenges, the insurances that fit and the dedicated contact.
 * Not drawn in Figma yet, so they reuse the site's existing pieces: the
 * Approach page's numbered steps, the sector product cards and the arch photo.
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
    <section className="bg-white">
      <div className={`${SECTOR_CONTAINER} pb-20 lg:pb-28`}>
        <SectionHeading>{t("challengesHeading")}</SectionHeading>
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
        <SectionHeading>{t("insurancesHeading")}</SectionHeading>
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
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

/**
 * "Uw vaste contactpersoon": photo, name and direct number once the client
 * names the sector's contact; until then the office's general number.
 */
export function SectorContact({ contact }: { contact?: SectorProfile["contact"] }) {
  const t = useTranslations("SectorProfile.contact");
  const phone = contact?.phone ?? "+32 50 46 10 46";
  const tel = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="bg-white">
      <div
        className={`${SECTOR_CONTAINER} ${SECTION_Y} grid items-center gap-10 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-16`}
      >
        {contact?.image ? (
          <Photo
            src={contact.image}
            alt={contact.name}
            mask="arch-tr"
            sizes="18rem"
            className="aspect-square w-full max-w-72"
          />
        ) : (
          <ImagePlaceholder mask="arch-tr" className="aspect-square w-full max-w-72" />
        )}
        <SectionHeading
          description={
            <div className="mt-5 max-w-xl">
              {contact ? (
                <>
                  <p className="text-lg font-semibold text-brand-navy">{contact.name}</p>
                  {contact.role ? (
                    <p className={`${BODY_TEXT} text-brand-muted`}>{contact.role}</p>
                  ) : null}
                </>
              ) : (
                <p className={`${BODY_TEXT} text-brand-ink`}>{t("pending")}</p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={tel} className={`${PILL} bg-brand-navy text-white hover:bg-brand-blue`}>
                  {t("call", { phone })}
                </a>
                <ButtonLink href="/contact" variant="outline">
                  {t("write")}
                </ButtonLink>
              </div>
            </div>
          }
        >
          {t("heading")}
        </SectionHeading>
      </div>
    </section>
  );
}
