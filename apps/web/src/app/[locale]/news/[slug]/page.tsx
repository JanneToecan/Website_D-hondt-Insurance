import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";
import { getArticleBySlug, getArticles } from "@/config/news";

type Params = { locale: string; slug: string };

/** Prerender a detail page per article (composed with the parent's locales). */
export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!getArticleBySlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: "News" });
  return { title: `${t(`articles.${slug}.title`)} — D'hondt Insurance` };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const t = await getTranslations("News");
  const format = await getFormatter();
  const body = t.raw(`articles.${slug}.body`) as string[];

  // Laid out like the current site's blog posts (dhondt-insurance.com/blog,
  // Janne, 2026-10-16): the photo, smaller, on the left half with the arched
  // top-right corner, the meta and title on the right half, then the article
  // flowing over two columns and closing with the contact button.
  return (
    <article className="bg-white py-16 lg:py-24">
      <div className={SECTOR_CONTAINER}>
        <Link
          href="/news"
          className="text-sm font-semibold text-brand-navy underline underline-offset-4 hover:opacity-70"
        >
          ← {t("backToNews")}
        </Link>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-16">
          {/* A circular arch, like the square photos elsewhere (40% of the
              side): here 40% of the height, which on a 10:7 box is 28% of the
              width. The plain arch-tr mask (40% / 40%) would stretch it into an
              ellipse on a box this wide. */}
          <Photo
            src={article.image}
            alt={t(`articles.${slug}.title`)}
            mask="none"
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[10/7] w-full rounded-tr-[28%_40%]"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
              {t(`categories.${article.category}`)}
              <span aria-hidden> · </span>
              <time dateTime={article.date}>
                {format.dateTime(new Date(article.date), { dateStyle: "long" })}
              </time>
            </p>
            <h1 className="mt-4 hyphens-auto text-3xl font-semibold uppercase leading-tight tracking-wide text-brand-navy [overflow-wrap:anywhere] sm:text-4xl lg:text-[45px] lg:leading-[55px]">
              {t(`articles.${slug}.title`)}
            </h1>
          </div>
        </div>

        {/* The paragraphs flow from the left column into the right one; a
            paragraph never splits across the two. */}
        <div className={`mt-12 gap-16 lg:mt-16 lg:columns-2 ${BODY_TEXT} text-brand-ink`}>
          {/* "## " marks a subheading and "• " a bullet (see config/news.ts). A
              subheading stays in the column of the paragraph it introduces. */}
          {body.map((paragraph, idx) =>
            paragraph.startsWith("## ") ? (
              <h2
                key={idx}
                className="mb-3 mt-8 break-after-avoid text-base font-semibold uppercase tracking-wide text-brand-navy first:mt-0"
              >
                {paragraph.slice(3)}
              </h2>
            ) : paragraph.startsWith("• ") ? (
              <p key={idx} className="mb-2 flex gap-2.5 break-inside-avoid">
                <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy" />
                <span>{paragraph.slice(2)}</span>
              </p>
            ) : (
              // A paragraph after a list gets the gap a list item lacks.
              <p key={idx} className={`mb-5 break-inside-avoid ${body[idx - 1]?.startsWith("• ") ? "mt-4" : ""}`}>
                {paragraph}
              </p>
            ),
          )}
          <ButtonLink href="/contact" className="mt-4">
            {t("contactCta")}
          </ButtonLink>
        </div>

        <div className="mt-14 border-t border-brand-line pt-8">
          <Link
            href="/news"
            className="text-sm font-semibold text-brand-navy underline underline-offset-4 hover:opacity-70"
          >
            ← {t("backToNews")}
          </Link>
        </div>
      </div>
    </article>
  );
}
