import { setRequestLocale } from "next-intl/server";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";

export default async function NewsletterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <section className="bg-white py-16 lg:py-24">
      <NewsletterForm />
    </section>
  );
}
