/**
 * Body-copy size for every paragraph on the site.
 *
 * `text-body` is generated from the `--text-body` theme token in globals.css:
 * a fixed 16px with its line-height (Janne, 2026-12-01: paragraphs the same
 * size everywhere, 16px).
 *
 * Apply this to the paragraph itself, or to a wrapper when several paragraphs
 * sit together (e.g. the home hero's intro block). Titles, labels, buttons and
 * nav links keep their own sizes — this is for prose only.
 */
export const BODY_TEXT = "text-body";

/**
 * Body copy inside a card. It was 13px (Janne, 2026-10-16); since 2026-12-01
 * every paragraph is 16px, so it is the same as `BODY_TEXT`. Kept as its own
 * name so the card paragraphs can differ again without hunting them down.
 */
export const CARD_TEXT = "text-body";

/**
 * Width of a `SectionHeading`'s icon column — the BookMark glyph plus the grid's
 * `gap-x-2.5`.
 *
 * The glyph is `h-[0.8em]` on a 26×18 viewBox, so it is `0.8 × 26/18 = 1.156em`
 * wide, measured against the *heading's* font size (`text-xl`, `sm:text-2xl`,
 * `lg:text-[25px]`): `1.25 × 1.156 + 0.625 = 2.07rem`, `1.5 × 1.156 + 0.625 =
 * 2.36rem` and `1.5625 × 1.156 + 0.625 = 2.43rem`.
 *
 * Use it to indent content that must line up with the heading text rather than
 * the glyph. Don't write it as `calc(…em…)` at the call site: `em` there
 * resolves against the surrounding font size, not the heading's, and lands short.
 */
export const HEADING_ICON_INSET = "pl-[2.07rem] sm:pl-[2.36rem] lg:pl-[2.43rem]";
