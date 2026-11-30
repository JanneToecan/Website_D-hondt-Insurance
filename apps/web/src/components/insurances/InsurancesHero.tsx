import { useTranslations } from "next-intl";
import type { Audience } from "@/config/audiences";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * Verzekeringen hero: two edge-bleeding photos (inner arches) with the page
 * title + book subheading in the middle (per the wireframe).
 *
 * The photos are landscape but their columns are tall (≥620px, ~a third of the
 * width), so `object-cover` scales them to the column's *height* and crops the
 * sides: the rendered image is ~1.5× the height wide, far more than the column.
 * `sizes` must describe that rendered width, not the column's, or the browser
 * fetches a variant too small for the box and upscales it into mush.
 */
const HERO_PHOTO_SIZES = "(min-width: 1024px) 65vw, 100vw";

type HeroPhotos = {
  left: string;
  right: string;
  /** Mirrors the left photo (business: turns the brewery workers to the text). */
  mirrorLeft: boolean;
  /** Crop of the right photo, as a Tailwind object-position class. */
  rightPosition?: string;
  /** Serve both files as they are, without next/image's resizing. */
  unoptimized?: boolean;
};

const HERO_PHOTOS: Record<Audience, HeroPhotos> = {
  business: {
    left: "/images/insurances/workers-inspecting-brewery-tanks.webp",
    right: "/images/insurances/engineers-inspecting-industrial-pipeline.webp",
    mirrorLeft: true,
  },
  // Both are ~2.8:1 panoramas, so a tall column shows only a narrow slice and
  // renders each far wider than the column (~1750px at the 620px minimum
  // height). A resized variant came out soft, and resizing the 3200px family
  // photo stalled the dev optimizer, so the already-optimised WebPs (q88) are
  // served as they are. The house sits at the right edge of its photo (~78%
  // across), so the crop is pulled over to it.
  personal: {
    left: "/images/insurances/family-cycling-mountains.webp",
    right: "/images/insurances/hands-protecting-model-house.webp",
    mirrorLeft: false,
    rightPosition: "object-[88%_50%]",
    unoptimized: true,
  },
};

/**
 * The personal overview has no frame yet (Janne is drawing it, 2026-10-15), so
 * it borrows this layout with its own photos and copy under `InsurancesPage.personal`.
 */
export function InsurancesHero({ audience }: { audience: Audience }) {
  const t = useTranslations(
    audience === "personal" ? "InsurancesPage.personal" : "InsurancesPage",
  );
  const photos = HERO_PHOTOS[audience];

  return (
    <section className="bg-white">
      <div className="grid lg:min-h-[620px] lg:grid-cols-[1fr_1.15fr_1fr]">
        <div className="relative">
          <Photo
            src={photos.left}
            alt={t("imageLeft")}
            mask="none"
            priority
            sizes={HERO_PHOTO_SIZES}
            quality={90}
            unoptimized={photos.unoptimized}
            imgClassName={photos.mirrorLeft ? "[transform:scaleX(-1)]" : undefined}
            className="h-full min-h-[280px] w-full rounded-tr-[5rem] lg:rounded-tr-[12rem]"
          />
          <Scrim />
        </div>

        <div className="flex flex-col items-center justify-center px-6 py-14 text-left">
          {/* Left-aligned text, but the block is centered in the gap between images. */}
          {/* The title goes in `above`, so the book icon hangs left of the whole
              block (title, subtitle, text) as on the other pages. The column is
              wider than before by about the icon's width, so the text keeps its
              measure next to the icon. */}
          <div className="max-w-md">
            <SectionHeading
              above={
                <h1 className="mb-6 hyphens-auto text-4xl font-semibold uppercase tracking-tight text-brand-navy [overflow-wrap:anywhere] sm:text-5xl">
                  {t("title")}
                </h1>
              }
              description={<p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>{t("intro")}</p>}
            >
              {t("subtitle")}
            </SectionHeading>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <Photo
            src={photos.right}
            imgClassName={photos.rightPosition}
            alt={t("imageRight")}
            mask="none"
            sizes={HERO_PHOTO_SIZES}
            unoptimized={photos.unoptimized}
            quality={90}
            className="h-full w-full rounded-tl-[12rem]"
          />
          <Scrim />
        </div>
      </div>
    </section>
  );
}

/**
 * White fade along a photo's bottom edge, as on the other heroes (Janne,
 * 2026-10-01). Figma `767:622` draws it over the bottom ~16% of each photo.
 * Gradient stops live in `.hero-scrim` — see globals.css.
 */
function Scrim() {
  return <div className="hero-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[16%]" />;
}
