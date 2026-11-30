import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  BUSINESS_INSURANCES,
  getBusinessInsuranceBySlug,
  getPersonalInsuranceBySlug,
  PERSONAL_INSURANCES,
} from "@/config/insurances";
import { PersonalInsurancePage } from "@/components/insurances/PersonalInsurancePage";
import { InsuranceHero } from "@/components/insurances/InsuranceHero";
import { InsurancePractice } from "@/components/insurances/InsurancePractice";
import { InsuranceTabs } from "@/components/insurances/InsuranceTabs";

type Params = { locale: string; audience: string; slug: string };

/**
 * One page per insurance, in two formats:
 *
 * - **personal** (Figma `1345:16162` legal aid and its siblings): a navy hero
 *   with the intro, the bands listed in `config/insurances.ts`, a call to
 *   action and the other personal categories.
 * - **business** (Figma `1339:5042` liability … `1341:8669` sport, hero
 *   redrawn 2026-10-15): the same navy hero, then the category's products as
 *   vertical tabs. Only categories with a `detail` in `config/insurances.ts`
 *   have one.
 *
 * Both open with `InsuranceHero` and its "verzekeringen > …" breadcrumb.
 *
 * The "Benieuwd…" band below comes from the locale layout.
 *
 * As with the sectors route, we do NOT filter the audience here: returning `[]`
 * for a parent combo makes Next drop static generation for the whole route. So
 * we emit every slug for every audience and let the page `notFound()` the
 * mismatches — those simply prerender as 404s.
 */
export function generateStaticParams() {
  return [
    ...PERSONAL_INSURANCES,
    ...BUSINESS_INSURANCES.filter((i) => i.detail),
  ].map((i) => ({ slug: i.slug }));
}

function findInsurance(audience: string, slug: string) {
  return audience === "business"
    ? getBusinessInsuranceBySlug(slug)
    : audience === "personal"
      ? getPersonalInsuranceBySlug(slug)
      : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, audience, slug } = await params;
  const insurance = findInsurance(audience, slug);
  if (!insurance) return {};
  const t = await getTranslations({ locale, namespace: "Insurances" });
  return { title: `${t(`${insurance.key}.label`)} — D'hondt Insurance` };
}

export default async function InsurancePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, audience, slug } = await params;
  setRequestLocale(locale);

  const tInsurances = await getTranslations("Insurances");

  const business = audience === "business" ? getBusinessInsuranceBySlug(slug) : undefined;
  if (business) {
    const t = await getTranslations("InsuranceDetail");
    return (
      <>
        {/* A category's own heading and second paragraph replace the shared
            "Verzekeringen op maat" as Janne redraws each hero (eigendom first). */}
        <InsuranceHero
          audience="business"
          title={tInsurances(`${business.key}.label`)}
          heading={t.has(`${business.key}.heroHeading`) ? t(`${business.key}.heroHeading`) : t("heading")}
          body={t(`${business.key}.intro`)}
          body2={t.has(`${business.key}.intro2`) ? t(`${business.key}.intro2`) : null}
        />
        <InsuranceTabs
          insuranceKey={business.key}
          heading={t(`${business.key}.tabsHeading`)}
          blocks={business.detail.blocks}
        />
        <InsurancePractice insuranceKey={business.key} />
      </>
    );
  }

  const insurance = audience === "personal" ? getPersonalInsuranceBySlug(slug) : undefined;
  if (!insurance) notFound();

  return <PersonalInsurancePage insurance={insurance} />;
}
