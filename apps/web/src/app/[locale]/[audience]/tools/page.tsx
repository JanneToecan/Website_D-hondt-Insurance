import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAudience } from "@/config/audiences";
import { ToolsHero } from "@/components/tools/ToolsHero";
import { ToolsGrid } from "@/components/tools/ToolsGrid";
import { ToolVideos } from "@/components/tools/ToolVideos";

export default async function ToolsPage({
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
      <ToolsHero audience={audience} />
      <ToolsGrid audience={audience} />
      <ToolVideos audience={audience} />
    </>
  );
}
