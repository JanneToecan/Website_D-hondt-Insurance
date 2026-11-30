import { redirect } from "next/navigation";
import { DEFAULT_AUDIENCE } from "@/config/audiences";

// The tools page differs per audience (`/{audience}/tools`). Links that carry no
// audience (footer, Over ons, old bookmarks) land on the default one.
export default async function ToolsRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/${DEFAULT_AUDIENCE}/tools`);
}
