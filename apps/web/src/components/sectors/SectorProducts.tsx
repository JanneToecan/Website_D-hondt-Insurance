import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { SECTION_Y } from "@/components/ui/spacing";
import { ProductCard } from "@/components/sectors/ProductDetail";
import type { ProductDetail } from "@/config/productDetails";

/**
 * "Specifieke verzekeringen voor de … sector" (Figma `1341:8900`): on the sky
 * band, one numbered arched card per insurance of the sector, each linking to
 * that insurance's page within the sector.
 */
export function SectorProducts({
  sector,
  products,
}: {
  sector: { key: string; slug: string };
  products: ProductDetail[];
}) {
  const t = useTranslations("ProductDetail");
  const heading = t.has(`specificHeadingBySector.${sector.key}`)
    ? t(`specificHeadingBySector.${sector.key}`)
    : t("specificHeading");

  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <SectionHeading allowWordBreaks={false}>{heading}</SectionHeading>
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard
              key={product.key}
              index={i + 1}
              href={`/business/sectors/${sector.slug}/${product.slug}`}
              title={t(`${product.key}.title`)}
              teaser={t(`${product.key}.teaser`)}
              moreLabel={t("moreAbout", { title: t(`${product.key}.title`) })}
              tone="white"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
