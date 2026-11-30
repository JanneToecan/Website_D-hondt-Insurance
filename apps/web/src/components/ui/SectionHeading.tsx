import type { ElementType, ReactNode } from "react";
import { BookMark } from "@/components/ui/BookMark";

/**
 * One size for every heading, per Janne's review (2026-09-28): the subtitles with
 * the book glyph must all match. The Figma draws them all on a ~38px line at 1512.
 * `HEADING_ICON_INSET` (typography.ts) and the home InsuranceGrid's pill/inset
 * are measured from it — keep them in step. Exported for titles that sit
 * opposite a SectionHeading without a book glyph (home "Blijf op de hoogte").
 */
// Desktop: Poppins 600, 25px on a 34px line (Janne's Figma values, 2026-10-16).
export const HEADING_SIZE = "text-xl sm:text-2xl leading-tight lg:text-[25px] lg:leading-[34px]";

type Tone = "navy" | "light";

const tones: Record<Tone, string> = {
  navy: "text-brand-navy",
  light: "text-white",
};

/**
 * The recurring section-heading motif: a book glyph followed by an uppercase
 * heading. `as` controls the rendered tag (default h2), `tone` the color (navy on light backgrounds, light on dark ones).
 *
 * Laid out as a `[icon | text]` grid so an optional `above` (a page <h1> sitting
 * over the heading), `description` (body copy) and `actions` (e.g. a button) all
 * render in the second column — i.e. aligned with the title text, not under the
 * book icon. Pass them here rather than as siblings to get that alignment.
 *
 * The `description` renders at the surrounding body size, not the title's, so
 * titles stay clearly larger than their body text.
 */
export function SectionHeading({
  children,
  above,
  description,
  actions,
  as: Tag = "h2" as ElementType,
  tone = "navy",
  className = "",
}: {
  children: ReactNode;
  above?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  as?: ElementType;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-[auto_1fr] items-start gap-x-2.5 ${tones[tone]} ${className}`}
    >
      {/* `above` (e.g. a page <h1>) takes a row of its own in the text column, so
          it lines up with the title and body rather than with the book icon. The
          empty cell holds the icon column open for that row. */}
      {above ? (
        <>
          <div aria-hidden />
          <div className="mb-6">{above}</div>
        </>
      ) : null}

      {/* The taller desktop line moves the text down, so the glyph follows. */}
      <BookMark className={`mt-[0.15em] lg:mt-[0.22em] ${HEADING_SIZE}`} />
      {/* Hyphenate, and break as a last resort: Dutch compounds such as
          "aansprakelijkheidsverzekeringen" are wider than a phone otherwise. */}
      <Tag className={`${HEADING_SIZE} hyphens-auto font-semibold uppercase tracking-wide [overflow-wrap:anywhere]`}>
        {children}
      </Tag>
      {description ? (
        <div className="col-start-2">{description}</div>
      ) : null}
      {actions ? <div className="col-start-2 mt-7">{actions}</div> : null}
    </div>
  );
}
