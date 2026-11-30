import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getTools } from "@/config/tools";
import type { Audience } from "@/config/audiences";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Sky band under the tools grid: one video per tool that has one *in the
 * visitor's language*, each under its logo and over its title.
 *
 * The videos are spoken in a specific language, so unlike the page's text they
 * do not fall back to Dutch — a locale with no recording shows no video, and
 * when no tool has one the band renders nothing at all rather than an empty
 * heading. Today that means nl + fr have the band; en/de/ro/pl/es do not.
 *
 * Embedded from `youtube-nocookie.com`, which holds off on YouTube's tracking
 * cookies until the visitor actually presses play — the site has no consent
 * banner yet, so the plain `youtube.com` embed would set them on page load.
 */
export function ToolVideos({ audience }: { audience: Audience }) {
  const t = useTranslations("Tools");
  const locale = useLocale() as Locale;

  const videos = getTools(audience).flatMap((tool) => {
    const id = tool.videos?.[locale];
    return id ? [{ tool, id }] : [];
  });

  if (videos.length === 0) return null;

  return (
    <section className="bg-brand-sky py-16 lg:py-24">
      <Container>
        <SectionHeading>{t("videosEyebrow")}</SectionHeading>

        {/* Capped and centred: at two videos, a full-width grid would stretch
            each embed past the point where the screencast inside stays legible.
            A lone video (en has Mobiss but no Mobility) drops to one column and a
            tighter cap, so it sits centred rather than stranded in the left one. */}
        <ul
          className={`mx-auto mt-14 grid gap-x-16 gap-y-14 ${
            videos.length === 1 ? "max-w-2xl" : "max-w-5xl sm:grid-cols-2"
          }`}
        >
          {videos.map(({ tool, id }) => {
            const title = t(`videos.${tool.key}`);
            return (
              <li key={tool.key}>
                <div className="flex h-16 items-end">
                  <Image
                    src={tool.logo.src}
                    alt=""
                    width={tool.logo.width}
                    height={tool.logo.height}
                    className="h-12 w-auto"
                  />
                </div>

                <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-brand-navy">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    title={title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>

                <h3 className="mt-5 text-base font-semibold uppercase tracking-wide text-brand-navy">
                  {title}
                </h3>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
