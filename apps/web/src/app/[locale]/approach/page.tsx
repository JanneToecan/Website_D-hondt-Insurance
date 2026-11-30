import { setRequestLocale } from "next-intl/server";
import { ApproachHero } from "@/components/approach/ApproachHero";
import { ApproachSteps } from "@/components/approach/ApproachSteps";

export default async function ApproachPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ApproachHero />
      <ApproachSteps />
    </>
  );
}
