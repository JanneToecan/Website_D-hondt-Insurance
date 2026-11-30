import { setRequestLocale } from "next-intl/server";
import { ClaimHero } from "@/components/claim/ClaimHero";
import { ClaimForm } from "@/components/claim/ClaimForm";

export default async function ClaimPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ClaimHero />
      <ClaimForm />
    </>
  );
}
