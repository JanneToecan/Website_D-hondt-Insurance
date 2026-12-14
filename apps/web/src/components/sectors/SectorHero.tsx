import { Photo } from "@/components/ui/Photo";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

/**
 * Sector-page hero (per the wireframe): a full-bleed photo with a white pill
 * holding the sector name, centered and straddling the photo's bottom edge.
 *
 * The pill overflows the section by half its height (`translate-y-1/2`), so the
 * following `SectorIntro` carries enough top padding to clear it.
 *
 * `src` is optional: sectors whose photo the designer hasn't delivered yet (the
 * "base" pages) render a placeholder band behind the same title tab, so the page
 * reads as a complete skeleton until the real hero photo lands.
 *
 * `tone="sky"` is for heroes above a sky band (the personal insurance pages,
 * Figma `1232:1502`): the tab and the fade take the band's colour so the title
 * rises out of the section below instead of out of white.
 */
const HERO_BOX = "h-[38vw] max-h-[560px] min-h-[280px] w-full";

export function SectorHero({
  src,
  title,
  tone = "white",
  imgClassName,
}: {
  src?: string;
  title: string;
  tone?: "white" | "sky";
  imgClassName?: string;
}) {
  const sky = tone === "sky";
  return (
    <section className="relative bg-white">
      {src ? (
        <Photo
          src={src}
          alt={title}
          mask="none"
          priority
          sizes="100vw"
          className={HERO_BOX}
          imgClassName={imgClassName}
        />
      ) : (
        <ImagePlaceholder mask="none" tone="navy" className={HERO_BOX} />
      )}

      {/* White scrim: a gentle fade of the photo into the page along the bottom
          edge, like the other page heroes. Kept shorter than the title tab so
          the tab's shape stays readable. Gradient stops live in `.hero-scrim`. */}
      <div className={`hero-scrim ${sky ? "hero-scrim-sky" : ""} pointer-events-none absolute inset-x-0 bottom-0 h-[7%]`} />

      {/* The title is a tab rounded only on its top corners, its bottom edge
          flush with the bottom of the photo (per the wireframe) — it rises from
          the bottom edge rather than straddling it as a pill. The title is as
          large as the home's "We protect your future" from sm (Janne,
          2026-10-16); long names may wrap inside the tab on a phone. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-6">
        <span className={`max-w-full rounded-t-[2.5rem] ${sky ? "bg-brand-sky" : "bg-white"} px-7 py-2.5 text-center text-2xl font-semibold uppercase leading-[1.02] tracking-tight text-brand-navy hyphens-none sm:px-10 sm:py-4 sm:text-[40px] lg:text-[45px]`}>
          {title}
        </span>
      </div>
    </section>
  );
}
