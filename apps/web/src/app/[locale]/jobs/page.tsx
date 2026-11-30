import { setRequestLocale } from "next-intl/server";
import { JobsHero } from "@/components/jobs/JobsHero";
import { JobsContent } from "@/components/jobs/JobsContent";

export default async function JobsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JobsHero />
      {/* List and spontaneous band live together in one client component
          because both open the same application modal. */}
      <JobsContent />
    </>
  );
}
