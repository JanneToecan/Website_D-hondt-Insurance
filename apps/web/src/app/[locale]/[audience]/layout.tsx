import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { AUDIENCES, isAudience } from "@/config/audiences";

export function generateStaticParams() {
  return AUDIENCES.map((audience) => ({ audience }));
}

export default async function AudienceLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string; audience: string }>;
}) {
  const { locale, audience } = await params;
  if (!isAudience(audience)) {
    notFound();
  }
  setRequestLocale(locale);
  // The sectors sub-nav now lives in the header as a hover/click overlay panel
  // (see Header.tsx), so the audience layout no longer renders a static band.
  return <>{children}</>;
}
