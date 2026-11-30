import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAudience } from "@/config/audiences";
import { InsurancesHero } from "@/components/insurances/InsurancesHero";
import { InsuranceGrid } from "@/components/home/InsuranceGrid";
import { TransportPackage } from "@/components/insurances/TransportPackage";

export default async function InsurancesPage({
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
      <InsurancesHero audience={audience} />
      {/* The white transport package adds its own top padding. */}
      <InsuranceGrid
        audience={audience}
        withHeader={false}
        tinted="middle"
        shortBottom={audience === "business"}
      />
      {/* The transport package is a business product. */}
      {audience === "business" ? <TransportPackage audience={audience} /> : null}
    </>
  );
}
