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

// Media box with a large top-right arch, shared by the video and <Photo>
// paths. On large screens it fills the screen height below the sticky header
// (Janne, 2026-11-30), with a floor so a short window doesn't flatten it; on
// smaller screens, where it sits above the text, it is square.
//
// The arch has a FIXED size (Janne, 2026-11-30: a bit rounder, and always the
// same shape and length, whatever the screen): an ellipse of 20rem across by
// 24rem down from lg. On a phone the box is only ~24rem wide, so there it is
// a fixed, smaller 9rem by 11rem.
const HERO_MEDIA_BOX =
  "aspect-square w-full rounded-tr-[9rem_11rem] lg:aspect-auto lg:h-[calc(100svh-5.5rem)] lg:min-h-[36rem] lg:rounded-tr-[20rem_24rem]";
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

            From xl the block is not centred but hangs from the top, beside
            the video's curve (Janne, 2026-10-16; Home V2, 2026-10-26). The
            arch is a fixed 24rem tall, so the title starts at a fixed 17rem. */}
        <div className="flex flex-col justify-center px-6 py-12 lg:px-12 lg:py-16 xl:justify-start xl:px-20 xl:pb-16 xl:pt-[17rem]">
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
