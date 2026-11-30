/**
 * The whitespace at a section's edge — 96px, 112px from `lg`. It is the gap above
 * the home "Nieuws" band, which Janne made the rule for every section edge
 * (2026-10-01): above "Onze verzekeringen", under the jobs teaser, and so on.
 *
 * Where two white sections meet, the gap between them is the sum of both sides'
 * padding, so one side may use less — the wireframe runs those gaps wider (~160px
 * grid → jobs, ~200px Waarom → pillars) than a coloured or photo band's edge.
 */
export const SECTION_Y = "py-24 lg:py-28";
export const SECTION_TOP = "pt-24 lg:pt-28";
export const SECTION_BOTTOM = "pb-24 lg:pb-28";
