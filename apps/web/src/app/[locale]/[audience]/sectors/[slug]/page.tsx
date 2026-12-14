import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSectorBySlug, SECTORS } from "@/config/sectors";
import { SectorHero } from "@/components/sectors/SectorHero";
import { SectorIntro } from "@/components/sectors/SectorIntro";
import { SectorBlocks } from "@/components/sectors/SectorBlocks";
import { SectorStubBlocks } from "@/components/sectors/SectorStubBlocks";
import { SectorProducts } from "@/components/sectors/SectorProducts";
import { InsuranceGrid } from "@/components/home/InsuranceGrid";
import { getSectorProducts } from "@/config/productDetails";
import {
  SectorChallenges,
  SectorInsurances,
} from "@/components/sectors/SectorProfileSections";

type Params = { locale: string; audience: string; slug: string };

/**
 * Prerender one page per sector that has `detail`.
 *
 * Sectors are a business-only surface, but we deliberately do NOT filter the
 * audience here: returning `[]` for the `personal` parent-combos makes Next drop
 * static generation for the *whole* route (business included). So we emit the
 * slugs for every audience and let the page component below `notFound()` the
 * non-business ones — those simply prerender as 404s.
 */
export function generateStaticParams() {
  return SECTORS.filter((s) => s.profile || s.detail || s.stub).map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, audience, slug } = await params;
  const sector = getSectorBySlug(slug);
  if (audience !== "business" || !(sector?.profile || sector?.detail || sector?.stub)) return {};
  const t = await getTranslations({ locale, namespace: "Sectors" });
  return { title: `${t(sector.key)} — D'hondt Insurance` };
}

export default async function SectorPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, audience, slug } = await params;
  setRequestLocale(locale);

  const sector = getSectorBySlug(slug);
  if (audience !== "business" || !(sector?.profile || sector?.detail || sector?.stub)) notFound();

  const tSectors = await getTranslations("Sectors");
  const title = tSectors(sector.key);

  // The sector pages proposed on 2026-11-28 (see `SectorProfile`).
  if (sector.profile) {
    const tProfile = await getTranslations("SectorProfile");
    return (
      <>
        <SectorHero
          src={sector.profile.heroImage}
          title={title}
          imgClassName={sector.profile.heroImagePosition}
        />
        <SectorIntro
          heading={tProfile(`${sector.key}.intro.heading`)}
          body={tProfile(`${sector.key}.intro.body`)}
          body2={tProfile(`${sector.key}.intro.body2`)}
          contactLabel={tProfile("contactCta")}
        />
        <SectorChallenges sectorKey={sector.key} challenges={sector.profile.challenges} />
        <SectorInsurances insurances={sector.profile.insurances} />
      </>
    );
  }

  // "Base" page: no wireframe/photos yet, so render the shared stub skeleton.
  if (!sector.detail) {
    const tStub = await getTranslations("SectorStub");
    return (
      <>
        <SectorHero title={title} />
        <SectorIntro
          heading={tStub("intro.heading")}
          body={tStub("intro.body")}
          body2={tStub("intro.body2")}
          contactLabel={tStub("contactCta")}
        />
        <SectorStubBlocks />
      </>
    );
  }

  const tDetail = await getTranslations("SectorDetail");
  return (
    <>
      <SectorHero src={sector.detail.heroImage} title={title} />
      <SectorIntro
        heading={tDetail(`${sector.key}.intro.heading`)}
        body={tDetail(`${sector.key}.intro.body`)}
        body2={tDetail(`${sector.key}.intro.body2`)}
        contactLabel={tDetail("contactCta")}
      />
      {sector.detail.productCards ? (
        <>
          <SectorProducts sector={sector} products={getSectorProducts(sector)} />
          <InsuranceGrid audience="business" eyebrow="eyebrowAll" />
        </>
      ) : (
        <SectorBlocks sectorKey={sector.key} blocks={sector.detail.blocks} />
      )}
    </>
  );
}
