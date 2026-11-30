/**
 * Content width for the sector detail pages — the intro and the blocks share it
 * so their columns line up. It is wider than the default `max-w-7xl` Container:
 * the wireframes were drawn at ~1440px, where `max-w-7xl` (1280px) fills the
 * screen, but on a wider monitor that cap strands the content in a narrow
 * centred band while the full-bleed header and hero span edge to edge. ~1680px
 * keeps the wireframe's margins on a large screen and still caps line length on
 * an ultrawide.
 *
 * The side padding is deliberately wider than the header's (`px-6 lg:px-8`): the
 * wireframes start the intro ~80px in at 1512, well inside the nav logo, and
 * Janne asked (2026-09-28) that it not run out to the logo's edge.
 */
export const SECTOR_CONTAINER =
  "mx-auto w-full max-w-[105rem] px-6 sm:px-10 lg:px-14 xl:px-20";

/**
 * Shared cap for the body text columns that sit beside a photo (hero, jobs).
 *
 * The column is capped so surplus width becomes whitespace to either side rather
 * than stretching the copy, but it steps up on wide viewports so the lines don't
 * read as pinched on an ultrawide screen.
 */
export const PROSE_COLUMN = "max-w-sm xl:max-w-md 2xl:max-w-lg";

/**
 * Cap for a text column that sits opposite a photo of its own size (Over ons:
 * internationaal verhaal, digitalisering, sport). Applied to *both* the prose
 * block and the photo, so heading + paragraph end up exactly as wide as the
 * image beside them. Change one and you change both.
 */
export const SIDE_COLUMN = "max-w-md";

/**
 * Shape of the photo that sits beside a text column of its own width (Over ons:
 * internationaal verhaal, digitalisering, sport; Aanpak: onze werkwijze). The
 * wireframes draw them all at the same ratio — 424.19×404.71 (internationaal
 * verhaal), 392×374 (digitalisering, sport) and 360×343 (onze werkwijze) are all
 * 1.048 — so they share one near-square box.
 */
export const SIDE_PHOTO_ASPECT = "aspect-[392/374]";
