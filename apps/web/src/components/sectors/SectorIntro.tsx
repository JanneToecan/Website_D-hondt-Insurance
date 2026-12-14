import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * The intro under a sector hero (per the wireframe): three columns spanning the
 * full content width — a book-marked heading, then the two lead paragraphs —
 * with a "Contacteer ons" pill under the last paragraph.
 *
 * The personal-insurance pages reuse it on the sky band (`tone="sky"`) with no
 * pill, and their columns hold several paragraphs, split on blank lines in the
 * copy (hence `whitespace-pre-line`).
 */
export function SectorIntro({
  heading,
  body,
  body2,
  contactLabel,
  tone = "white",
}: {
  heading: string;
  body: string;
  body2: string;
  contactLabel?: string;
  tone?: "white" | "sky";
}) {
  return (
    <section className={tone === "sky" ? "bg-brand-sky" : "bg-white"}>
      {/* Three equal columns spanning the full content width. */}
      <div
        className={`${SECTOR_CONTAINER} grid gap-8 pb-16 pt-20 lg:grid-cols-3 lg:gap-10 lg:pb-20 lg:pt-28`}
      >
        <SectionHeading allowWordBreaks={false}>{heading}</SectionHeading>

        {/* Several sector intros run on from the first column into the second
            mid-sentence, like a newspaper. Stacked on a phone the two would
            leave a gap inside that sentence, so there they read as one text. */}
        <p className={`whitespace-pre-line ${BODY_TEXT} text-brand-ink lg:hidden`}>
          {/[.!?:)]s*$/.test(body) ? `${body}

${body2}` : `${body} ${body2}`}
        </p>

        <p className={`hidden whitespace-pre-line ${BODY_TEXT} text-brand-ink lg:block`}>{body}</p>

        {/* Button lives under the last paragraph, per the wireframe. */}
        <div className={contactLabel ? "" : "hidden lg:block"}>
          <p className={`hidden whitespace-pre-line ${BODY_TEXT} text-brand-ink lg:block`}>{body2}</p>
          {contactLabel ? (
            <ButtonLink href="/contact" className="lg:mt-8">
              {contactLabel}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
