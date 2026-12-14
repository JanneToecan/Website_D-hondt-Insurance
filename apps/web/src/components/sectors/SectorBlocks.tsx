"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Photo } from "@/components/ui/Photo";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  SECTOR_CONTAINER,
  SIDE_COLUMN,
  SIDE_PHOTO_ASPECT,
} from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";
import type { SectorBlock } from "@/config/sectors";

/**
 * The sector page's body: the wireframe's alternating image/text blocks. Blocks
 * are grouped two-per-band, and the bands alternate a sky tint then white (so a
 * four-block sector reads sky · white, as drawn). Within a block the photo sits
 * left or right per `imageSide`, its arch corner facing outward, and the copy
 * carries a stack of collapsible toggles.
 *
 * Toggle bodies are **placeholder** — the wireframe only shows the collapsed
 * labels — so have Janne/the client confirm them before launch.
 *
 * The business insurance pages reuse it: `namespace` points it at their own
 * copy, a block's `copy` at a sector block it shares text with, and each row
 * carries its key as an `id` so the page's anchor bar can jump to it.
 */
export function SectorBlocks({
  sectorKey,
  blocks,
  namespace = "SectorDetail",
}: {
  sectorKey: string;
  blocks: SectorBlock[];
  namespace?: "SectorDetail" | "InsuranceDetail";
}) {
  // Unscoped, because a block's `copy` may live under another namespace.
  const t = useTranslations();

  const bands: SectorBlock[][] = [];
  for (let i = 0; i < blocks.length; i += 2) {
    bands.push(blocks.slice(i, i + 2));
  }

  return (
    <>
      {bands.map((band, bandIdx) => (
        <section
          key={bandIdx}
          className={bandIdx % 2 === 0 ? "bg-brand-sky" : "bg-white"}
        >
          <div className={`${SECTOR_CONTAINER} space-y-20 py-16 lg:space-y-28 lg:py-24`}>
            {band.map((block) => (
              <BlockRow
                key={block.key}
                block={block}
                base={block.copy ?? `${namespace}.${sectorKey}.blocks.${block.key}`}
                t={t}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function BlockRow({
  block,
  base,
  t,
}: {
  block: SectorBlock;
  base: string;
  t: ReturnType<typeof useTranslations>;
}) {
  const title = t(`${base}.title`);
  const imageLeft = block.imageSide === "left";

  // Photo and text share one width (`SIDE_COLUMN`) and a near-square box, exactly
  // like the Over ons sections; each hugs the centre gutter so the pair sits
  // grouped with even whitespace on the outer edges, whichever side the photo is.
  return (
    <div
      id={block.key}
      // Clears the sticky header when jumped to from an anchor link.
      className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20"
    >
      {/* `image` is optional, mirroring `SectorHero`'s optional `src`: a sector
          can be fully written before the designer has delivered its photos, and
          a placeholder keeps the block reading as a finished row until they
          land. Swapping one in is a single line in `config/sectors.ts`. */}
      {block.image ? (
        <Photo
          src={block.image}
          alt={title}
          mask={imageLeft ? "arch-bl" : "arch-tr"}
          sizes="(min-width: 1024px) 28rem, 100vw"
          imgClassName={block.imagePosition}
          className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} ${
            imageLeft
              ? "lg:order-1 lg:justify-self-end"
              : "lg:order-2 lg:justify-self-start"
          }`}
        />
      ) : (
        <ImagePlaceholder
          mask={imageLeft ? "arch-bl" : "arch-tr"}
          className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} ${
            imageLeft
              ? "lg:order-1 lg:justify-self-end"
              : "lg:order-2 lg:justify-self-start"
          }`}
        />
      )}

      <div
        className={`${SIDE_COLUMN} ${
          imageLeft
            ? "lg:order-2 lg:justify-self-start"
            : "lg:order-1 lg:justify-self-end"
        }`}
      >
        {/* Body + toggles go *inside* SectionHeading (its `col-start-2`), so the
            book icon hangs top-left and every line of content sits in the column
            to its right — the icon-left-of-content motif the other pages use. */}
        <SectionHeading
          allowWordBreaks={false}
          description={
            <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>
              {t(`${base}.body`)}
            </p>
          }
          actions={
            <div className="w-full">
              {block.toggles.map((toggle) => (
                <Toggle
                  key={toggle}
                  label={t(`${base}.toggles.${toggle}.label`)}
                  body={t(`${base}.toggles.${toggle}.body`)}
                />
              ))}
            </div>
          }
        >
          {title}
        </SectionHeading>
      </div>
    </div>
  );
}

export function Toggle({
  label,
  body,
  onOpened,
}: {
  label: string;
  body: string;
  /** Called once the body has eased open (300ms), with its final height. */
  onOpened?: () => void;
}) {
  const [open, setOpen] = useState(false);

  function toggle() {
    setOpen(!open);
    if (!open && onOpened) window.setTimeout(onOpened, 320);
  }

  return (
    <div className="border-b border-brand-navy">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 py-4 text-left"
      >
        <span className="text-sm font-semibold uppercase tracking-wide text-brand-navy sm:text-base">
          {label}
        </span>
        <Chevron open={open} />
      </button>

      {/* Grid-rows 0fr→1fr eases open to the copy's natural height; kept mounted
          both ways so the collapse animates too (instant under reduced motion). */}
      <div
        role="region"
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className={`pb-5 ${BODY_TEXT} leading-snug text-brand-slate`}>
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 shrink-0 text-brand-navy transition-transform ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
