"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Photo } from "@/components/ui/Photo";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Toggle } from "@/components/sectors/SectorBlocks";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";
import type { SectorBlock } from "@/config/sectors";

/**
 * The products of a business insurance category (Figma `1339:5042`, cached as
 * docs/assets/figma/insurance-liability-1339-5042.png): on the sky band, a
 * vertical list of numbered tabs on the left and, on the right, a white panel
 * arched top-right with the selected product's title, text, toggles and photo.
 *
 * It replaces the stacked photo/text blocks and the anchor bar, but reads the
 * same block config and copy, so a block's `copy` still points at the sector
 * text it shares. A single-product category shows one tab, as drawn.
 */
/** The photo's corner, concentric with the panel's (see the photo column). */
const PHOTO_CORNER = "rounded-tr-[2.5rem] lg:rounded-tr-[4.5rem]";

export function InsuranceTabs({
  insuranceKey,
  heading,
  blocks,
}: {
  insuranceKey: string;
  heading: string;
  blocks: SectorBlock[];
}) {
  // Unscoped, because a block's `copy` may live under another namespace.
  const t = useTranslations();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);

  // Opening a toggle keeps the whole panel on screen (meeting 2026-10-19): if
  // it now runs past the bottom of the viewport, the page scrolls until its
  // bottom is in view, but never so far that its top (and the tabs beside it)
  // goes under the sticky header. A panel taller than the screen lines up
  // with its top instead.
  function keepPanelInView() {
    const el = panel.current;
    if (!el) return;
    const header = 112; // the sticky header (scroll-mt-28)
    const rect = el.getBoundingClientRect();
    const overflow = rect.bottom - window.innerHeight;
    if (overflow <= 0) return;
    const by = Math.min(overflow + 24, rect.top - header);
    if (by <= 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: by, behavior: reduce ? "auto" : "smooth" });
  }

  const base = (block: SectorBlock) =>
    block.copy ?? `InsuranceDetail.${insuranceKey}.blocks.${block.key}`;

  // Roving focus per the WAI-ARIA tabs pattern: arrows move and select.
  function onKeyDown(event: KeyboardEvent) {
    const last = blocks.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? active === last ? 0 : active + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? active === 0 ? last : active - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const block = blocks[active];
  const title = t(`${base(block)}.title`);

  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} py-20 lg:py-28`}>
        <SectionHeading>{heading}</SectionHeading>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-4 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={heading}
            onKeyDown={onKeyDown}
            className="flex flex-col gap-3"
          >
            {blocks.map((b, i) => {
              const selected = i === active;
              return (
                <button
                  key={b.key}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${b.key}`}
                  aria-selected={selected}
                  aria-controls={`panel-${b.key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-4 px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wide transition-colors sm:text-sm ${
                    selected
                      ? "rounded-tr-[1.5rem] bg-brand-navy text-white"
                      : "bg-white text-brand-navy hover:bg-brand-sky-soft"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 min-w-9 shrink-0 items-center justify-center rounded-full px-2 text-[0.7rem] tabular-nums ${
                      selected ? "bg-white text-brand-navy" : "bg-brand-sky-soft text-brand-navy"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">{t(`${base(b)}.title`)}</span>
                </button>
              );
            })}
          </div>

          <div
            key={block.key}
            ref={panel}
            role="tabpanel"
            id={`panel-${block.key}`}
            aria-labelledby={`tab-${block.key}`}
            className="grid grid-cols-1 gap-10 rounded-tr-[5rem] bg-white px-6 py-10 sm:px-10 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] lg:rounded-tr-[8rem] lg:px-14 lg:py-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] xl:gap-14"
          >
            <div>
              <h3 className="text-xl font-semibold uppercase leading-snug tracking-wide text-brand-navy sm:text-2xl">
                {title}
              </h3>
              {/* A product can be toggles only (Fraude) or text only (TIP en
                  Go & Deliver), per the 2026-11-28 additions. */}
              {t.has(`${base(block)}.body`) ? (
                <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>{t(`${base(block)}.body`)}</p>
              ) : null}
              {block.toggles.length > 0 ? (
              <div className="mt-8 border-t border-brand-navy/20">
                {block.toggles.map((toggle) => (
                  <Toggle
                    key={toggle}
                    label={t(`${base(block)}.toggles.${toggle}.label`)}
                    body={t(`${base(block)}.toggles.${toggle}.body`)}
                    onOpened={keepPanelInView}
                  />
                ))}
              </div>
              ) : null}
            </div>

            {/* No top offset: the photo's gap to the panel's top edge matches its
                gap to the right edge (the panel's padding is equal on both).
                Its corner runs parallel to the panel's (Janne, 2026-10-16): a
                radius of the panel's minus that gap, so both arcs share a
                centre. Desktop 8rem − 3.5rem = 4.5rem; below, 5rem − 2.5rem. */}
            <div>
              {block.image ? (
                <Photo
                  src={block.image}
                  alt={title}
                  mask="none"
                  sizes="(min-width: 1280px) 19rem, (min-width: 768px) 16rem, 100vw"
                  imgClassName={block.imagePosition}
                  className={`aspect-[392/374] w-full ${PHOTO_CORNER}`}
                />
              ) : (
                <ImagePlaceholder mask="none" className={`aspect-[392/374] w-full ${PHOTO_CORNER}`} />
              )}
              {/* Justified, so the lines run edge to edge across the photo's width
                  (Janne, 2026-10-16). */}
              <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>
                {t.rich("InsuranceDetail.questions", {
                  link: (chunks) => (
                    <Link
                      href="/contact"
                      className="font-bold uppercase text-brand-navy underline underline-offset-4"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
