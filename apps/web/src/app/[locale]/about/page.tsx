import { setRequestLocale } from "next-intl/server";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutFigures } from "@/components/about/AboutFigures";
import { AboutLeadership } from "@/components/about/AboutLeadership";
import { AboutDigital } from "@/components/about/AboutDigital";
import { JobsTeaser } from "@/components/home/JobsTeaser";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutFigures />
      <AboutLeadership />
      <AboutDigital />
      {/* Same copy + photos as the home teaser, on the wireframe's sky band. */}
      <JobsTeaser className="bg-brand-sky" />
    </>
  );
}
