import { useTranslations } from "next-intl";
import type { Audience } from "@/config/audiences";
import { Photo } from "@/components/ui/Photo";
import { PROSE_COLUMN } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

const HERO_IMAGE: Record<Audience, string> = {
  business: "/images/home/team-container-terminal.webp",
  personal: "/images/home/family-car-soccer.webp",
};

/** Each audience's hero loop, shown in place of the still photo. The personal
 *  one is the family-by-the-car still in motion (delivered 2026-10-19). */
const HERO_VIDEO: Partial<Record<Audience, string>> = {
  business: "/videos/home/protect-your-future.mp4",
  personal: "/videos/home/family-car-soccer.mp4",
};

// Near-square media box (per the wireframe: ~1:1 at desktop) with a large
// top-right arch. Shared by the video and <Photo> paths; the max-height keeps it
// from getting excessively tall on ultrawide screens.
//
// The arch is an ELLIPTICAL radius: 29% of the box's width by 37% of its height,
// traced off the designer's reference, so it scales down with the box on small
// screens. The horizontal radius is capped at what it measures on the 1512px
// design board (~17rem): past that width the box's height is pinned by the
// max-height while its width keeps growing, and an uncapped 29% stretched the
// corner sideways on a wide monitor (Janne, 2026-09-30: same corner always).
const HERO_MEDIA_BOX =
  "aspect-[4/3] w-full rounded-tr-[min(29%,17rem)_37%] lg:aspect-square lg:max-h-[820px]";
const HERO_MEDIA_CLASS = `relative overflow-hidden ${HERO_MEDIA_BOX}`;

export function Hero({ audience }: { audience: Audience }) {
  const t = useTranslations("Home");
  const videoSrc = HERO_VIDEO[audience];
  // The personal home has its own lead and intro (Janne's text edits, 2026-11-28).
  const intro = audience === "personal" ? "personalHero." : "";

  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-[1.6fr_1fr]">
        {/* Media bleeds to the left viewport edge, directly under the header;
            only the top-right corner is arched (per the wireframe). */}
        {videoSrc ? (
          <div className={HERO_MEDIA_CLASS}>
            <video
              src={videoSrc}
              aria-label={t(`heroImage.${audience}`)}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : (
          <Photo
            src={HERO_IMAGE[audience]}
            alt={t(`heroImage.${audience}`)}
            mask="none"
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className={HERO_MEDIA_BOX}
          />
        )}

        {/* Text is capped and, on large screens, centered in its column so extra
            width becomes symmetric whitespace instead of widening the text. The
            horizontal padding sets the minimum gutter, so the copy never crowds
            the video's arch on the left.

            From xl the block starts just under the end of the video's arch
            (Janne, 2026-10-16) instead of being centred: the arch is 37% of the
            box's height, and the box is the 1.6fr column (61.54vw) squared,
            capped at 820px.

            Home V2 (2026-10-26) made the title much larger and pulled it up
            beside the curve: it now starts a quarter of the way down the box. */}
        <div className="flex flex-col justify-center px-6 py-12 lg:px-12 lg:py-16 xl:justify-start xl:px-20 xl:pb-16 xl:pt-[calc(min(61.54vw,820px)*0.26)]">
          <div className={`w-full ${PROSE_COLUMN} lg:mx-auto`}>
            {/* Home V2: "We protect" in semibold over an italic "your future",
                75px on the 1512px board and scaling with the layout from
                there. Each line is kept whole; at worst it runs into the
                column's gutter. */}
            <h1 className="whitespace-nowrap text-[clamp(2.5rem,4.96vw,5.5rem)] font-semibold leading-[0.95] tracking-tight text-brand-navy">
              {t.rich("tagline", {
                em: (chunks) => (
                  <em className="block font-sans-italic font-normal italic">{chunks}</em>
                ),
              })}
            </h1>

            {/* The lead, body and the short sky rule above them sit inset from
                the title, as drawn. */}
            <div className="lg:pl-10 xl:pl-14">
              <div aria-hidden className="mt-10 h-1.5 w-20 bg-brand-sky lg:mt-16" />
              <p className="mt-7 text-[clamp(1.0625rem,1.1905vw,1.375rem)] font-semibold leading-[1.35] text-brand-navy">
                {t(`${intro}introLead`)}
              </p>

              {/* Each home has its own intro since Janne's text edits of
                  2026-11-28 (before that, both shared the business text).
                  The ondernemer/particulier toggle that followed is gone from
                  the frames; the header's switch does that job. */}
              <div className={`mt-4 space-y-4 ${BODY_TEXT} text-brand-ink`}>
                <p>{t(`${intro}intro`)}</p>
                <p>{t(`${intro}intro2`)}</p>
                <p>{t(`${intro}intro3`)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
