/**
 * News articles shown on `/{locale}/news` and `/{locale}/news/{slug}`.
 *
 * Only the *stable* data lives here: an English `slug` (per project convention —
 * never Dutch identifiers, and it doubles as the translation key + URL segment),
 * the cover `image`, the publication `date` (ISO, locale-formatted at render),
 * and a `category` key. All displayed copy — the Dutch/English title, excerpt and
 * body paragraphs — lives under the `News.articles.<slug>` namespace in
 * `translations/*.json` and is read with `t` / `t.raw(...)`.
 *
 * The articles are the ten on the old site's blog page (dhondt-insurance.com/blog,
 * copied 2026-10-19; its older pages 404). In a body, a paragraph starting with "## " is a subheading and
 * one starting with "• " a bullet. Every read goes through the two functions
 * below, so a CMS can replace this list without touching the pages.
 */
/**
 * The tags (categories) an article can carry, in the order the filter chips
 * render — matches the Figma: Insights · Nieuws & updates · Tips & advies. Each
 * is a key into `News.categories.*`. When the admin backend exists this becomes
 * the editable tag list; a chip only shows if an article actually uses it.
 */
export const NEWS_TAGS = ["insights", "news-updates", "tips-advice"] as const;
export type NewsTag = (typeof NEWS_TAGS)[number];

export type Article = {
  /** English slug — translation key *and* URL segment (`/news/<slug>`). */
  slug: string;
  /** Cover photo under `public/images/news/`. */
  image: string;
  /** Publication date, ISO `yyyy-mm-dd`. Formatted per-locale at render. */
  date: string;
  /** The article's tag — drives the index filter. See `NEWS_TAGS`. */
  category: NewsTag;
};

/** Newest first is applied in `getArticles()`, so source order is free. */
const ARTICLES: Article[] = [
  {
    slug: "workplace-accident-reporting-2027",
    image: "/images/news/workplace-accident-reporting-2027.webp",
    date: "2026-10-30",
    category: "news-updates",
  },
  {
    slug: "sellers-interest-cargo-insurance",
    image: "/images/news/sellers-interest-cargo-insurance.webp",
    date: "2026-09-11",
    category: "tips-advice",
  },
  {
    slug: "vehicle-inspection-rules-flanders",
    image: "/images/news/vehicle-inspection-rules-flanders.webp",
    date: "2026-08-13",
    category: "news-updates",
  },
  {
    slug: "right-to-be-forgotten-insurance",
    image: "/images/news/right-to-be-forgotten-insurance.webp",
    date: "2026-06-30",
    category: "news-updates",
  },
  {
    slug: "holiday-home-abroad",
    image: "/images/news/mediterranean-holiday-home-sea-view.webp",
    date: "2026-06-16",
    category: "tips-advice",
  },
  {
    slug: "self-employed-on-the-road",
    image: "/images/news/contractor-van-tools-equipment.webp",
    date: "2026-05-08",
    category: "tips-advice",
  },
  {
    slug: "insurance-tax-increase-july-2026",
    image: "/images/news/insurance-tax-increase-july-2026.webp",
    date: "2026-03-19",
    category: "news-updates",
  },
  {
    slug: "retention-is-the-new-recruitment",
    image: "/images/news/retention-is-the-new-recruitment.webp",
    date: "2025-10-17",
    category: "insights",
  },
  {
    slug: "vapz-contribution-changes-2026",
    image: "/images/news/vapz-contribution-changes-2026.webp",
    date: "2025-10-14",
    category: "news-updates",
  },
  {
    slug: "machinery-breakdown-insurance",
    image: "/images/news/machinery-breakdown-insurance.webp",
    date: "2025-10-02",
    category: "tips-advice",
  },
  {
    slug: "why-invest-in-employee-benefits",
    image: "/images/jobs/colleagues-collaborating-laptop.webp",
    date: "2025-04-18",
    category: "insights",
  },
];

/**
 * All articles, newest first. Single read point for the index + home teaser —
 * replace the body with the real API/CMS call when the admin backend exists.
 */
export function getArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** One article by slug, or `undefined` if it doesn't exist (→ 404). */
export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
