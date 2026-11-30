import { redirect } from "next/navigation";
import { DEFAULT_AUDIENCE } from "@/config/audiences";

// The locale root has no audience-neutral home; send visitors to the default audience.
export default async function LocaleIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/${DEFAULT_AUDIENCE}`);
}
