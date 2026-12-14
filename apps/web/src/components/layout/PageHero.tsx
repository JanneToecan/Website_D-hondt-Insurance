import { Photo } from "@/components/ui/Photo";
import { BookMark } from "@/components/ui/BookMark";
import { HEADING_SIZE, SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * The shared hero for the standalone pages (Over ons, Aanpak, Contact): a
 * full-bleed photo with a white arch panel carving the bottom-left, holding the
 * page title + book subheading + intro.
 *
 * Two bits of geometry are load-bearing, both taken from the wireframes:
 *
 * 1. The white card is a fixed 33rem wide, so it stays the same modest size at
 *    every viewport instead of stretching on large screens. It has to clear the
 *    longest title on one line ("OVER ONS" at text-6xl).
 *
 * 2. With `offsetForCard`, the photo box is `100% + 33rem` wide and anchored at
 *    the left edge. That puts the image's centre at `(viewport + card) / 2`,
 *    which is exactly the centre of the strip the card leaves uncovered — so a
 *    subject shot dead-centre stays optically centred in the visible area
 *    instead of hiding behind the card. The section clips the overflow.
 *
 * The two 33rem values must therefore stay in step. They're written out as
 * literals because Tailwind only sees class names it can read in the source.
 */
export function PageHero({
  src,
  alt,
  title,
  /** Book-icon subheading over the intro. Omit for a plain title + intro. */
  eyebrow,
  intro,
  /**
   * Paragraphs that continue the intro below the hero, for an intro too long
   * for the card (Over ons, Janne 2026-11-30): the card keeps its drawn size
   * and holds only the opening paragraph; the rest runs on under the photo,
   * side by side on wide screens, starting at the card's text edge.
   */
  continuation,
  /** Crop nudge on the photo, e.g. `object-[50%_35%]`. */
  imgClassName = "object-[50%_35%]",
  quality,
  /**
   * Widen the photo box past the viewport so the subject re-centres in the
   * strip beside the card (see 2 above). Turn it **off** for photos whose
   * subject already sits right of centre, or that are cropped tight enough that
   * the extra width reads as an unwanted zoom — the box then just fills the
   * viewport, exactly as drawn in the wireframe.
   */
  offsetForCard = true,
  /**
   * Height of the photo box: the wireframe's 35.5vw, rounded to 35.
   *
   * The cap is what matters. It used to be 500px, which starved the hero on a
   * wide monitor — the box keeps widening while its height stays pinned, so the
   * 2.33:1 photos were cropped to a ~4.8:1 band of heads (48% of the photo at
   * 1893px, 38% at 2560px) with the subject matter below the fold of the crop.
   *
   * Height does not change the magnification: every hero photo here is wider
   * than its box is tall, so `object-cover` scales to the box's *width* and the
   * height only decides how much of the photo survives the vertical crop. Keep
   * that true if you swap a photo in — a box taller than the scaled photo flips
   * cover to height-limited and silently zooms in instead.
   */
  heightClassName = "h-[35vw] max-h-[760px] min-h-[320px]",
}: {
  src: string;
  alt: string;
  title: string;
  eyebrow?: string;
  intro: string;
  continuation?: string[];
  imgClassName?: string;
  quality?: 75 | 90;
  offsetForCard?: boolean;
  heightClassName?: string;
}) {
  const hero = (
    <section className="relative isolate overflow-hidden bg-white">
      <Photo
        src={src}
        alt={alt}
        mask="none"
        priority
        sizes={
          offsetForCard
            ? "(min-width: 640px) calc(100vw + 33rem), 100vw"
            : "100vw"
        }
        quality={quality}
        imgClassName={imgClassName}
        className={`w-full ${heightClassName} ${
          offsetForCard ? "sm:w-[calc(100%_+_33rem)]" : ""
        }`}
      />

      {/* White scrim: fades the photo into the page along the bottom edge only.
          Sits over the photo but under the card (which renders after it).
          Kept low so the card's arch stays readable against the photo.
          Gradient stops live in `.hero-scrim` — see globals.css for why. */}
      <div className="hero-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[10%]" />

      <div className="absolute bottom-0 left-0 flex min-h-[64%] w-[min(33rem,calc(100%_-_1.5rem))] flex-col justify-center rounded-tr-[5rem] bg-white py-[clamp(1.5rem,3.5vw,3rem)] pr-8 pl-6 sm:rounded-tr-[12rem] sm:pl-10 lg:pl-20">
        <div className="max-w-[21.25rem]">
          {eyebrow ? (
            <SectionHeading
              above={
                <h1 className="text-4xl font-semibold uppercase leading-none tracking-tight lg:text-[45px]">
                  {title}
                </h1>
              }
              description={
                <p
                  className={`mt-4 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}
                >
                  {intro}
                </p>
              }
            >
              {eyebrow}
            </SectionHeading>
          ) : (
            <>
              <h1 className="text-4xl font-semibold uppercase leading-none tracking-tight text-brand-navy lg:text-[45px]">
                {title}
              </h1>
              <p
                className={`mt-4 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}
              >
                {intro}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );

  if (!continuation?.length) return hero;

  return (
    <>
      {hero}
      {/* An editorial spread under the photo (Janne, 2026-12-01: "high end"):
          the paragraphs side by side from md, each opened by the short sky
          rule of the home hero, set a little airier than body copy. Same grid
          as SectionHeading with an invisible book icon, so the text starts
          on the page frame of "Over ons" (AboutFrame), centred like the rest of the site. */}
      <div className="bg-white pt-4 pb-20 sm:pt-16 lg:pt-24 lg:pb-28">
        <div
          className={`grid grid-cols-[auto_1fr] gap-x-2.5 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12`}
        >
          <BookMark className={`invisible ${HEADING_SIZE}`} />
          <div className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
            {continuation.map((paragraph) => (
              <div key={paragraph}>
                <span aria-hidden className="block h-1 w-12 bg-brand-sky" />
                <p
                  className={`mt-6 ${BODY_TEXT} leading-relaxed text-brand-ink`}
                >
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
