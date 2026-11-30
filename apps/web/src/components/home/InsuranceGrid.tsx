import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BUSINESS_INSURANCES, PERSONAL_INSURANCES } from "@/config/insurances";
import type { Audience } from "@/config/audiences";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_BOTTOM, SECTION_TOP } from "@/components/ui/spacing";

/** One insurance-category cell (number + label + teaser + "meer info" link). */
export function InsuranceCell({
  index,
  href,
  label,
  teaser,
  more,
  className = "",
}: {
  index: number;
  href: string;
  label: string;
  teaser: string;
  more: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      // The teaser row takes up the slack, so the "meer info" links of a row
      // of cells line up whatever the teaser's length (meeting 2026-10-19).
      className={`group grid grid-cols-[1.75rem_1fr] grid-rows-[auto_1fr_auto] gap-x-3 gap-y-3 p-5 sm:p-7 lg:p-8 ${className}`}
    >
      <span className="text-base font-bold text-brand-navy">
        {String(index).padStart(2, "0")}
      </span>
      {/* The number column has a fixed width, so the labels of 01 and 02 start
          on the same line. min-w-0 + hyphens: a long label still wraps rather
          than widening the page. */}
      <h3 className="min-w-0 self-center hyphens-auto text-base font-semibold uppercase tracking-wide text-brand-navy [overflow-wrap:anywhere]">
        {label}
      </h3>
      <p className={`col-start-2 ${BODY_TEXT} text-brand-muted`}>{teaser}</p>
      <span className="col-start-2 mt-3 text-sm font-bold text-brand-navy underline underline-offset-4 group-hover:decoration-2">
        {more}
      </span>
    </Link>
  );
}

/** The navy "Advies op maat" tile that closes an insurance grid. */
export function AdviceTile() {
  const t = useTranslations("Home.insurances");
  return (
    <div className="flex flex-col rounded-br-[4.5rem] bg-brand-navy p-5 text-white sm:p-7 lg:p-8">
      <h3 className="text-base font-semibold uppercase tracking-wide">
        {t("advice.title")}
      </h3>
      <p className={`mt-3 flex-1 ${BODY_TEXT} text-white/80`}>{t("advice.body")}</p>
      <Link
        href="/contact"
        className="mt-6 text-sm font-bold text-white underline underline-offset-4"
      >
        {t("advice.cta")}
      </Link>
    </div>
  );
}

/** Cells per desktop row: business four, personal three (client sketch,
 *  2026-10-16), whose advice then follows as a full-width band. */
const ROW: Record<Audience, number> = { business: 4, personal: 3 };

/**
 * The navy "Advies op maat" closing the personal grid as a full-width band
 * (client sketch, 2026-10-16), rounded at both bottom corners. On large screens it sits on a six-part grid with
 * no side padding or column gap, so its sixths line up with the thirds above:
 * the title block spans sixths 2–3 and centres on the line between the first
 * and second columns, the text spans 4–5 and centres on the second/third line.
 */
function AdviceBand() {
  const t = useTranslations("Home.insurances");
  return (
    <div className="grid grid-cols-1 gap-6 rounded-b-[4.5rem] bg-brand-navy p-5 pb-12 text-white sm:p-7 sm:pb-14 lg:grid-cols-6 lg:items-center lg:gap-x-0 lg:px-0 lg:py-12">
      <div className="lg:col-span-2 lg:col-start-2 lg:justify-self-center lg:px-4">
        <h3 className="text-base font-semibold uppercase tracking-wide">{t("advice.title")}</h3>
        {/* Stacked, the description reads before the link, as in the tile;
            side by side it moves to its own column (below). */}
        <p className={`mt-3 ${BODY_TEXT} text-white/80 lg:hidden`}>{t("advice.personalBody")}</p>
        <Link
          href="/contact"
          className="mt-3 inline-block text-sm font-bold text-white underline underline-offset-4"
        >
          {t("advice.personalCta")}
        </Link>
      </div>
      <p className={`hidden ${BODY_TEXT} text-white/80 lg:col-span-2 lg:col-start-4 lg:block lg:justify-self-center lg:px-4`}>
        {t("advice.personalBody")}
      </p>
    </div>
  );
}

/**
 * The "Onze verzekeringen" grid. Business: 11 categories in rows of four, the
 * last closed by the advice tile. Personal: 9 in rows of three, then the advice
 * as a full-width band.
 * `tinted` picks which rows get the sky band — "outer" (home) or "middle"
 * (verzekeringen overview). `withHeader` shows the eyebrow + "meer info" pill;
 * `eyebrow` overrides its title (the sector overview's "al onze verzekeringen
 * voor ondernemers", Figma `1341:8900`; the personal home's "onze persoonlijke
 * verzekeringen").
 */
export function InsuranceGrid({
  audience,
  withHeader = true,
  tinted = "outer",
  eyebrow,
  shortBottom = false,
}: {
  audience: Audience;
  withHeader?: boolean;
  tinted?: "outer" | "middle";
  eyebrow?: "eyebrowAll" | "eyebrowPersonal";
  /** Set where a white section follows, which adds its own top padding. */
  shortBottom?: boolean;
}) {
  const t = useTranslations("Home.insurances");
  const labels = useTranslations("Insurances");

  const categories: { key: string; slug: string }[] =
    audience === "personal" ? PERSONAL_INSURANCES : BUSINESS_INSURANCES;
  const perRow = ROW[audience];
  const rows = Array.from({ length: Math.ceil(categories.length / perRow) }, (_, r) =>
    categories.slice(r * perRow, (r + 1) * perRow),
  );
  const band = audience === "personal";

  const cell = (
    cat: { key: string; slug: string },
    i: number,
    className = "",
  ) => (
    <InsuranceCell
      key={cat.key}
      index={i + 1}
      href={`/${audience}/insurances/${cat.slug}`}
      label={labels(`${cat.key}.label`)}
      teaser={labels(`${cat.key}.teaser`)}
      more={t("more")}
      className={className}
    />
  );

  // On a phone the cells stack one per row and tint alternately, so the list
  // reads as even stripes. Once the cells sit side by side (a row of four as
  // 2×2 from sm, a row of three only from lg, where the labels fit), whole
  // rows tint instead.
  const tintClass = (index: number, rowTint: boolean) => {
    const phone = index % 2 === 0 ? "bg-brand-sky-soft" : "bg-transparent";
    if (perRow === 3) return `${phone} ${rowTint ? "lg:bg-brand-sky-soft" : "lg:bg-transparent"}`;
    return `${phone} ${rowTint ? "sm:bg-brand-sky-soft" : "sm:bg-transparent"}`;
  };

  const row = (
    cats: { key: string; slug: string }[],
    offset: number,
    tint: boolean,
    withAdvice = false,
  ) => (
    <div
      key={offset}
      className={`grid grid-cols-1 ${perRow === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}
    >
      {cats.map((cat, i) => cell(cat, offset + i, tintClass(offset + i, tint)))}
      {withAdvice ? (
        <AdviceTile />
      ) : null}
    </div>
  );

  return (
    // Both edges are section edges: as much whitespace under the list as above
    // "Nieuws" (Janne, 2026-10-19), which now follows it on the business home.
    // Kept short only where a white section follows and adds its own top
    // padding — together ~160px, as in the wireframe.
    <Container className={`${SECTION_TOP} ${shortBottom ? "pb-12" : SECTION_BOTTOM}`}>
      {withHeader ? (
        // `sm:pr-[2.36rem] lg:pr-[2.43rem]` mirrors the grid's inset below, so the pill's right
        // edge lands on the grid's right edge.
        // On a phone the pill drops under the title, which then has the full
        // width instead of breaking mid-word beside it.
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:justify-between sm:pr-[2.36rem] lg:pr-[2.43rem]">
          {/* min-w-0 lets the title wrap instead of squeezing the pill. */}
          <SectionHeading className="min-w-0">
            {t(eyebrow ?? "eyebrow")}
          </SectionHeading>
          {/* The pill is exactly as tall as the title's line box (text-xl/2xl
              at leading-tight, i.e. 1.25 × 1.25rem / 1.5rem) and starts on the
              same line, so it reads as part of the title row. */}
          <ButtonLink
            href={`/${audience}/insurances`}
            size="text"
            className="h-[1.5625rem] shrink-0 sm:h-[1.875rem]"
          >
            {t("more")}
          </ButtonLink>
        </div>
      ) : null}

      {/* With a header, the rows are inset by the heading's icon column (icon +
          gap) so the band's left edge lines up with the heading text and the
          book glyph sits beside the grid rather than on it. */}
      <div className={`space-y-0 ${withHeader ? "mt-16 sm:mx-[2.36rem] lg:mx-[2.43rem] lg:mt-24" : ""}`}>
        {rows.map((cats, r) =>
          // Rows alternate: "outer" tints the 1st and 3rd, "middle" the 2nd.
          row(cats, r * perRow, (r % 2 === 0) === (tinted === "outer"), !band && r === rows.length - 1),
        )}
        {band ? <AdviceBand /> : null}
      </div>
    </Container>
  );
}
