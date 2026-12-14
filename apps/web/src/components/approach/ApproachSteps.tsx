import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { HEADING_SIZE, SectionHeading } from "@/components/ui/SectionHeading";
import { SIDE_PHOTO_ASPECT } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

// Four steps since 2026-11-28: "Wij blijven uw aanspreekpunt" was added.
const STEPS = ["one", "two", "three", "four"] as const;

/**
 * "Onze werkwijze": intro + office photo (left) and 4 numbered steps (right).
 *
 * The wireframe does *not* split the container in half. The pair is right-
 * aligned inside it at the widths drawn there — a 22.5rem prose/photo column
 * (the photo is 360×343) and a 25rem steps column — so the leftover width falls
 * away as whitespace on the left, under the hero's white card.
 *
 * Each step is a `[number | text]` grid. The rule hangs from the number, centred
 * under it, and stretches to the bottom of the body copy; the title and the body
 * share a left edge. Both details are load-bearing — the rule must not sit
 * between the title and its own paragraph.
 */
export function ApproachSteps() {
  const t = useTranslations("Approach");

  return (
    <Container className="py-20 lg:py-28">
      <div className="flex flex-col gap-16 lg:flex-row lg:justify-end lg:gap-24 xl:gap-[10.5rem]">
        <div className="w-full lg:w-[22.5rem]">
          <SectionHeading
            // The intro is optional: its text moved into step four (2026-11-28).
            description={
              t("methodIntro") ? (
                <p className={`mt-5 ${BODY_TEXT} text-brand-ink`}>{t("methodIntro")}</p>
              ) : undefined
            }
          >
            {t("methodEyebrow")}
          </SectionHeading>
          <Photo
            src="/images/approach/open-plan-office-desks.webp"
            alt={t("methodImage")}
            mask="arch-tr"
            sizes="(min-width: 1024px) 22.5rem, 100vw"
            // The source is a tall portrait; anchoring low in the frame keeps
            // the desks (not the ceiling) in the near-square box.
            imgClassName="object-[50%_58%]"
            className={`mt-12 w-full ${SIDE_PHOTO_ASPECT}`}
          />
        </div>

        <ol className="w-full space-y-14 lg:w-[25rem]">
          {STEPS.map((key, i) => (
            <li key={key} className="grid grid-cols-[3rem_1fr] gap-x-2">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold leading-none text-brand-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < STEPS.length - 1 ? (
                  <span aria-hidden className="mt-3 w-0.5 flex-1 bg-brand-steel" />
                ) : null}
              </div>

              {/* The rule is `flex-1`, so it stops at the bottom of this cell.
                  The padding is what lets it run on past the last line of copy,
                  as drawn in the wireframe. */}
              <div className="pb-5">
                <h3 className={`${HEADING_SIZE} font-semibold uppercase tracking-wide text-brand-navy`}>
                  {t(`steps.${key}.title`)}
                </h3>
                <p className={`mt-3 ${BODY_TEXT} text-brand-ink`}>
                  {t(`steps.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}
