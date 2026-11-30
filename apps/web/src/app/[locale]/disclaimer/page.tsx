import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/legal/LegalPage";

export default async function DisclaimerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <LegalPage docKey="disclaimer" />;
}
