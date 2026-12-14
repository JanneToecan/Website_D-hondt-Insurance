"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { BODY_TEXT } from "@/components/ui/typography";
import { getArticles, NEWS_TAGS } from "@/config/news";

/**
 * The `/news` index (1:1 with the Figma): a right-aligned controls row — an
 * underlined search on the left, tag-filter pills on the right, sharing one
 * bottom rule — above a uniform grid of arch-masked cards (photo, title, "lees
 * meer"; no date/category line, per the frame).
 *
 * Filter chips come from `NEWS_TAGS`, shown only for tags an article actually
 * uses. The selected chip is an outlined white pill; the rest are solid navy —
 * so on load "Alle artikels" reads selected, exactly as drawn. Search matches
 * title + excerpt.
 *
 * Six cards a page, with page links below (meeting 2026-10-19). Searching or
 * picking a tag starts again at the first page.
 *
 * Client component for the interactivity; still reads `getArticles()` + the
 * merged next-intl messages (so titles are the Dutch article copy).
 */
const PAGE_SIZE = 6;

export function NewsList() {
  const t = useTranslations("News");
  const articles = getArticles();

  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const top = useRef<HTMLElement>(null);

  // Only the tags in use, in the canonical `NEWS_TAGS` order (matches the frame).
  const tags = useMemo(
    () => NEWS_TAGS.filter((tag) => articles.some((a) => a.category === tag)),
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (activeTag && article.category !== activeTag) return false;
      if (!q) return true;
      const title = t(`articles.${article.slug}.title`).toLowerCase();
      const excerpt = t(`articles.${article.slug}.excerpt`).toLowerCase();
      return title.includes(q) || excerpt.includes(q);
    });
  }, [articles, query, activeTag, t]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const current = Math.min(page, Math.max(pageCount - 1, 0));
  const shown = filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  // A new page starts at the controls, not wherever the last one was left.
  function goTo(next: number) {
    setPage(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  if (articles.length === 0) {
    return (
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <p className={`text-center ${BODY_TEXT} text-brand-ink`}>{t("empty")}</p>
        </Container>
      </section>
    );
  }

  return (
    <section ref={top} className="scroll-mt-20 bg-white py-16 lg:py-24">
      <Container className="lg:px-12">
        {/* Right-aligned controls sharing one navy underline: search left, pills
            right. The left of the page stays empty on wide screens, as drawn. */}
        <div className="ml-auto flex max-w-3xl flex-col gap-5 border-b border-brand-line pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="relative w-full sm:w-56">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              aria-label={t("searchLabel")}
              className="w-full bg-transparent py-1 pl-7 pr-2 text-sm text-brand-navy focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 sm:justify-end">
            <FilterChip
              active={activeTag === null}
              onClick={() => {
                setActiveTag(null);
                setPage(0);
              }}
            >
              {t("filterAll")}
            </FilterChip>
            {tags.map((tag) => (
              <FilterChip
                key={tag}
                active={activeTag === tag}
                onClick={() => {
                  setActiveTag(activeTag === tag ? null : tag);
                  setPage(0);
                }}
              >
                {t(`categories.${tag}`)}
              </FilterChip>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className={`mt-16 text-center ${BODY_TEXT} text-brand-ink`}>
            {t("noResults")}
          </p>
        ) : (
          <div className="mt-14 grid gap-x-12 gap-y-16 sm:grid-cols-2 md:grid-cols-3 lg:gap-x-16">
            {shown.map((article) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                // A column whose last item is pushed down, so the "lees meer"
                // links line up across a row whatever the title length
                // (meeting 2026-10-19).
                className="group flex flex-col"
              >
                <Photo
                  src={article.image}
                  alt={t(`articles.${article.slug}.title`)}
                  mask="arch-tr"
                  sizes="(min-width: 768px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-square w-full"
                />
                <h3 className="mt-6 hyphens-none text-lg font-semibold uppercase leading-snug tracking-wide text-brand-navy">
                  {t(`articles.${article.slug}.title`)}
                </h3>
                <span className="mt-auto self-start pt-3 text-sm font-bold text-brand-navy underline underline-offset-4">
                  {t("readMore")}
                </span>
              </Link>
            ))}
          </div>
        )}

        {pageCount > 1 ? (
          <nav
            aria-label={t("pagination")}
            className="mt-16 flex flex-wrap items-center justify-center gap-2"
          >
            <PageButton disabled={current === 0} onClick={() => goTo(current - 1)}>
              <span aria-hidden>&larr; </span>
              {t("previous")}
            </PageButton>
            {Array.from({ length: pageCount }, (_, i) => (
              <PageButton
                key={i}
                active={i === current}
                onClick={() => goTo(i)}
                label={t("page", { page: i + 1 })}
              >
                {i + 1}
              </PageButton>
            ))}
            <PageButton disabled={current === pageCount - 1} onClick={() => goTo(current + 1)}>
              {t("next")}
              <span aria-hidden> &rarr;</span>
            </PageButton>
          </nav>
        ) : null}
      </Container>
    </section>
  );
}

/**
 * Selected → outlined white box with a single arched top-left corner (the brand
 * arch motif, a 26px radius per Janne); unselected → solid navy with square
 * corners. So the default (All selected) matches the frame: "Alle artikels"
 * outlined + arched, tags square navy.
 */
function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
        active
          ? "rounded-tl-[26px] border border-brand-navy bg-white text-brand-navy"
          : "bg-brand-navy text-white hover:bg-brand-blue"
      }`}
    >
      {children}
    </button>
  );
}

/** A page link, styled like the filter chips: the current page is the outlined,
 *  arched one; the others are navy text. */
function PageButton({
  active = false,
  disabled = false,
  label,
  onClick,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  label?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`min-w-10 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-brand-navy transition-colors disabled:cursor-default disabled:opacity-30 ${
        active
          ? "rounded-tl-[26px] border border-brand-navy"
          : "border border-transparent hover:underline hover:underline-offset-4 disabled:hover:no-underline"
      }`}
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-navy"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx="9" cy="9" r="6" />
      <path d="m14 14 4 4" strokeLinecap="round" />
    </svg>
  );
}
