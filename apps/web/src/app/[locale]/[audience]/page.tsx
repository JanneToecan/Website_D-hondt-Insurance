import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAudience } from "@/config/audiences";
import { Hero } from "@/components/home/Hero";
import { WhySection } from "@/components/home/WhySection";
import { Pillars } from "@/components/home/Pillars";
import { PromoBanner } from "@/components/home/PromoBanner";
import { InsuranceGrid } from "@/components/home/InsuranceGrid";
import { NewsTeaser } from "@/components/home/NewsTeaser";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string; audience: string }>;
}) {
  const { locale, audience } = await params;
  if (!isAudience(audience)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <>
      <Hero audience={audience} />
      <WhySection audience={audience} />

      {/* Business shows three pillars; personal shows its insurance grid, the
          same one as on /personal/insurances (meeting 2026-10-19). */}
      {audience === "business" ? (
        <Pillars />
      ) : (
        <InsuranceGrid audience={audience} eyebrow="eyebrowPersonal" />
      )}

      <PromoBanner variant={audience === "business" ? "claim" : "contact"} />
      {/* The personal home no longer lists the business categories (Figma 789:1276). */}
      {audience === "business" ? <InsuranceGrid audience={audience} /> : null}
      {/* No jobs teaser on either home any more (meeting 2026-10-19). */}
      <NewsTeaser />
    </>
  );
}
