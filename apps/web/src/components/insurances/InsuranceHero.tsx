import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT, HEADING_ICON_INSET } from "@/components/ui/typography";
import type { Audience } from "@/config/audiences";

/**
 * The navy band that opens every insurance page, business and personal alike
 * (Janne's "Header verzekeringen V2", 2026-10-20): the title with the
 * "verzekeringen > <title>" breadcrumb on its right, over a sky rule that runs
 * to the window's right edge, then the book-marked heading beside one or two
 * paragraphs. V2 drops the "Contacteer ons" pill.
 */
export function InsuranceHero({
  audience,
  title,
  heading,
  body,
  body2,
}: {
  audience: Audience;
  title: string;
  heading: string;
  body: string;
  /** The right-hand column. */
  body2?: string | null;
}) {
  const t = useTranslations("InsuranceDetail");

  return (
    // overflow-hidden clips the rule's bleed, so it never widens the page.
    <section className="overflow-hidden bg-brand-navy text-white">
      <div className={`${SECTOR_CONTAINER} pb-16 pt-12 lg:pb-20 lg:pt-20`}>
        {/* Title, breadcrumb and rule are inset by the book icon's column, so
            the icon of the heading below hangs left of them (as on every other
            page). On a phone the breadcrumb goes above the title, which needs
            the full width. */}
        <div className={HEADING_ICON_INSET}>
          <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
            <h1 className="min-w-0 hyphens-auto text-[1.625rem] font-semibold uppercase leading-tight tracking-wide [overflow-wrap:anywhere] sm:text-4xl lg:text-[45px] lg:leading-[55px]">
              {title}
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="shrink-0 text-xs font-semibold uppercase tracking-wide"
            >
              <Link
                href={`/${audience}/insurances`}
                className="text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                {t("breadcrumbRoot")}
              </Link>
              <span aria-hidden className="mx-1.5 text-white/85">
                &gt;
              </span>
              <span aria-current="page">{title}</span>
            </nav>
          </div>
          {/* A window wide, so it runs past the container to the window's
              right edge, where the section clips it. */}
          <div aria-hidden className="mt-3 h-1.5 w-screen bg-brand-sky lg:mt-0.5" />
        </div>

        {/* The heading on the left; from xl the paragraphs take two fixed
            columns on the right, as drawn. */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.3fr)_1fr_1fr] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_21rem_21rem] xl:gap-x-32">
          <SectionHeading tone="light">{heading}</SectionHeading>
          <p className={`whitespace-pre-line ${BODY_TEXT} text-white/85 lg:pt-1`}>{body}</p>
          {body2 ? (
            <p className={`whitespace-pre-line ${BODY_TEXT} text-white/85 lg:pt-1`}>{body2}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
