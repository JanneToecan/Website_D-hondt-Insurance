"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { VACANCIES } from "@/config/jobs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

/** The three body lists every vacancy shares, in display order. */
const SECTIONS = ["tasks", "profile", "offer"] as const;

/**
 * Content column for the list. The left inset lands on the hero's *text* outline
 * (the hero card's `pl-6/10/20` plus the book-icon column), and the right inset
 * matches it so the rules and columns sit with even margins on both sides.
 * Values = hero-card padding + the book-icon inset (2.07rem / 2.36rem / 2.43rem).
 */
export const CONTENT = "mx-auto w-full px-[3.57rem] sm:px-[4.86rem] lg:px-[7.43rem]";

/**
 * Pulls the panel's book-marked title back out into the left margin by the
 * book-icon column, so the icon hangs where the hero's icon does while the title
 * text stays on the `CONTENT` outline (aligned with the collapsed rows).
 */
const HANG_ICON = "-ml-[2.07rem] sm:-ml-[2.36rem] lg:-ml-[2.43rem]";

/**
 * "Join our team": the accordion of open vacancies from `config/jobs.ts`,
 * laid out 1:1 with the wireframe.
 *
 * Collapsed rows are the vacancy name (compact uppercase) with the arrow right
 * beside it, separated by thick navy rules (including one above the first row).
 * Opening a row eases in a full-bleed sky band (square corners) laid out as six
 * blocks on a 3-column grid (meeting 2026-10-19): the book-marked title +
 * employment-type meta, the "Functieomschrijving" intro and the apply button on
 * the first row, the three lists on the second. One row is open at a time; all
 * start closed.
 *
 * "Solliciteer hier" opens the application **modal** with this vacancy
 * preselected — per Janne's 2026-08-25 update there is no separate application
 * page. The old `mailto:` to `contactEmail` is gone; applications now go through
 * POST /applications and land in the admin plus the hr@ inbox.
 */
export function JobsList({ onApply }: { onApply: (vacancyKey: string) => void }) {
  const t = useTranslations("Jobs");
  // All rows start closed (feedback 2026-10-07).
  const [openKey, setOpenKey] = useState<string | null>(null);
  const rows = useRef(new Map<string, HTMLDivElement>());
  const lastKey = VACANCIES[VACANCIES.length - 1]?.key;
  const lastOpen = openKey !== null && openKey === lastKey;

  // A vacancy may rename the shared headings: the internship has "Over de
  // stage", "Mogelijke afdelingen" and "Voor wie".
  const heading = (key: string, section: "description" | (typeof SECTIONS)[number]) =>
    t.has(`vacancies.${key}.headings.${section}`)
      ? t(`vacancies.${key}.headings.${section}`)
      : t(`sections.${section}`);

  // Opening a row brings it to the top of the viewport, every time. Without
  // this the page only moved when the browser's scroll anchoring happened to
  // kick in (a row above collapsing), so it scrolled once and then not again.
  // It waits for the 300ms open/close ease so the previous row has collapsed
  // and the target's position is final.
  function toggle(key: string, open: boolean) {
    setOpenKey(open ? null : key);
    if (open) return;
    window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      rows.current.get(key)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 320);
  }

  return (
    // With the last row open its band runs straight into the navy
    // spontaneous band, as in the Stage frame: no closing rule, no white gap.
    <section
      className={`bg-white pt-16 transition-[padding] duration-300 ease-out motion-reduce:transition-none lg:pt-24 ${
        lastOpen ? "pb-0" : "pb-16 lg:pb-24"
      }`}
    >
      {/* As large as the hero's "JOBS" title (text-4xl → 45px on lg). */}
      <h2
        className={`${CONTENT} text-center text-4xl font-semibold uppercase tracking-wide text-brand-navy lg:text-[45px]`}
      >
        {t("listHeading")}
      </h2>

      {VACANCIES.length === 0 ? (
        <p className={`${CONTENT} mt-12 text-center ${BODY_TEXT} text-brand-ink`}>
          {t("empty")}
        </p>
      ) : (
        <div className="mt-12">
          {VACANCIES.map((v) => {
            const open = openKey === v.key;
            const title = t(`vacancies.${v.key}.title`);
            const panelId = `vacancy-${v.key}`;

            return (
              <div
                key={v.key}
                ref={(el) => {
                  if (el) rows.current.set(v.key, el);
                  else rows.current.delete(v.key);
                }}
                // Clears the sticky header when scrolled to.
                className="scroll-mt-28"
              >
                <div className={CONTENT}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(v.key, open)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      // Unselected rows are the navy at 60% (Figma 766:106);
                      // only the open one is full navy. The chevron follows.
                      className={`flex w-full items-center gap-3 py-5 text-left transition-colors ${
                        open ? "text-brand-navy" : "text-brand-navy/60 hover:text-brand-navy"
                      }`}
                    >
                      <span className="text-base font-semibold uppercase tracking-wide">
                        {title}
                      </span>
                      <Chevron open={open} />
                      {t.has(`vacancies.${v.key}.tag`) ? (
                        <span className="rounded-full bg-brand-sky px-2.5 py-1 text-[0.625rem] font-semibold uppercase leading-none tracking-wide text-brand-navy">
                          {t(`vacancies.${v.key}.tag`)}
                        </span>
                      ) : null}
                    </button>
                  </h3>
                </div>

                {/* Grid-rows 0fr→1fr animates to the content's natural height
                    (no fixed max-height guess), so it eases open/closed instead
                    of snapping. Kept mounted both ways so the collapse animates
                    too; reduced-motion users get an instant toggle. */}
                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!open}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="bg-brand-sky">
                      <div className={`${CONTENT} py-16 lg:py-24`}>
                        {/* Same columns as the lists below, so the six
                            blocks line up as a 3×2 grid. */}
                        <div className="grid items-start gap-x-16 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-24">
                          <div>
                            {/* Book icon hangs into the left margin; title text
                                stays on the CONTENT outline. */}
                            <SectionHeading className={HANG_ICON}>
                              {title}
                            </SectionHeading>
                            {t.has(`vacancies.${v.key}.meta`) ? (
                              // The internship lists its own lines instead
                              // of an employment type.
                              <ul className="mt-4 space-y-1 text-sm uppercase tracking-wide text-brand-navy">
                                {(t.raw(`vacancies.${v.key}.meta`) as string[]).map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                            ) : (
                              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-muted">
                                {t("employmentLabel")}:{" "}
                                {t(`vacancies.${v.key}.contract`)}
                              </p>
                            )}
                          </div>

                          <div>
                            <h4 className="text-base font-semibold uppercase tracking-wide text-brand-navy">
                              {heading(v.key, "description")}
                            </h4>
                            <p className={`mt-5 ${BODY_TEXT} leading-snug text-brand-slate`}>
                              {t(`vacancies.${v.key}.intro`)}
                            </p>
                          </div>

                          {/* On the right edge, as drawn in the Stage frame. */}
                          <div className="lg:justify-self-end">
                            <button
                              type="button"
                              onClick={() => onApply(v.key)}
                              aria-label={t("applyAria", { title })}
                              className="inline-flex items-center justify-center rounded-full bg-brand-navy px-7 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-blue"
                            >
                              {t.has(`vacancies.${v.key}.apply`)
                                ? t(`vacancies.${v.key}.apply`)
                                : t("apply")}
                            </button>
                          </div>
                        </div>

                        {/* Figma 766:106 left ~195px between the two rows at
                            1512; tightened to 96px (meeting 2026-10-19), and
                            scaled down where the columns stack. */}
                        <div className="mt-16 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-x-24">
                          {SECTIONS.map((section) => {
                            const items = t.raw(
                              `vacancies.${v.key}.${section}`,
                            ) as string[];
                            return (
                              <div key={section}>
                                <h4 className="text-base font-semibold uppercase tracking-wide text-brand-navy">
                                  {heading(v.key, section)}
                                </h4>
                                {/* No extra gap between bullets: they sit at the
                                    same spacing as a wrapped line (feedback 2026-10-07). */}
                                <ul className="mt-4">
                                  {items.map((item, idx) => (
                                    <li
                                      key={idx}
                                      className={`flex gap-2.5 ${BODY_TEXT} leading-snug text-brand-slate`}
                                    >
                                      <span
                                        aria-hidden
                                        className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy"
                                      />
                                      <BulletText text={item} />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider sits *after* the panel, so an open row's rule lands
                    below its blue band rather than between the row and band. */}
                {open && v.key === lastKey ? null : (
                  <div className={CONTENT}>
                    <div className="border-t-2 border-brand-navy/60" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** A list item; a leading "**Productie:**" is set in bold. */
function BulletText({ text }: { text: string }) {
  const match = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(text);
  if (!match) return <span>{text}</span>;
  return (
    <span>
      <strong className="font-semibold text-brand-navy">{match[1]}</strong> {match[2]}
    </span>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 shrink-0 transition-transform ${
        open ? "rotate-90" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
