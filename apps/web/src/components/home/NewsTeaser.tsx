import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { HEADING_SIZE, SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";
import { getArticles } from "@/config/news";

/**
 * "Nieuws" on the homes: the three newest articles, newest first, each
 * opening its own page (Janne, 2026-10-16), rather than placeholder stories
 * that all led to the overview.
 */
export function NewsTeaser() {
  const t = useTranslations("Home.news");
  const tNews = useTranslations("News");
  const articles = getArticles().slice(0, 3);

  return (
    <section className="bg-brand-sky">
      <Container className={`${SECTION_Y} lg:px-12`}>
        <div className="flex flex-row items-start justify-between gap-6">
          <SectionHeading className="shrink-0">
            {t("eyebrow")}
          </SectionHeading>
          {/* Sits beside the eyebrow at every width (per the wireframe). From
              `lg` the block ends on the container's right edge — also the right
              edge of the last article image below — but its text stays
              left-aligned, and the title matches the eyebrow's size (Janne,
              2026-10-01). Figma draws the copy in a 343px box. */}
          <div className="w-3/5 lg:w-[22rem]">
            <h2 className={`${HEADING_SIZE} font-semibold uppercase tracking-wide text-brand-navy`}>
              {t("heading")}
            </h2>
            <p className={`mt-3 ${BODY_TEXT} text-brand-ink`}>{t("body")}</p>
          </div>
        </div>

        {/* Inset on the left by the heading's icon column (icon + gap) so the
            first image lines up with the eyebrow text and the book glyph sits
            beside the row. The right edge stays on the container, where the
            "blijf op de hoogte" block ends. */}
        <div className="mt-14 grid gap-16 sm:ml-[2.36rem] md:grid-cols-3 lg:ml-[2.43rem] lg:gap-24">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              // Links line up across the row, as on the news index.
              className="group flex flex-col"
            >
              <Photo
                src={article.image}
                alt={tNews(`articles.${article.slug}.title`)}
                mask="arch-tr"
                sizes="(min-width: 768px) 30vw, 100vw"
                className="aspect-square w-full"
              />
              <h3 className="mt-6 hyphens-none text-lg font-semibold uppercase leading-snug tracking-wide text-brand-navy">
                {tNews(`articles.${article.slug}.title`)}
              </h3>
              <span className="mt-auto self-start pt-3 text-sm font-bold text-brand-navy underline underline-offset-4">
                {t("more")}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
