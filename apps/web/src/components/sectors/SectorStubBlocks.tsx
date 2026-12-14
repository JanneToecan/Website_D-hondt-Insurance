import { getTranslations } from "next-intl/server";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  SECTOR_CONTAINER,
  SIDE_COLUMN,
  SIDE_PHOTO_ASPECT,
} from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";

/**
 * Placeholder body for a "base" sector page — a sector that has no wireframe yet
 * (the designer is still sourcing photos and picking which insurances fit). It
 * renders the recurring skeleton she asked for: the alternating blue/white
 * bands, each with a placeholder image and lorem-ipsum copy, so the page reads
 * as a real sector template ready to be filled in.
 *
 * All copy is shared (the `SectorStub` namespace), not authored per sector —
 * lighting up a real sector means giving it a `detail` in `config/sectors.ts`
 * plus a `SectorDetail.<key>` block, exactly like the 7 built sectors.
 */
const BLOCKS = [
  { key: "one", imageSide: "right" as const },
  { key: "two", imageSide: "left" as const },
];

export async function SectorStubBlocks() {
  const t = await getTranslations("SectorStub");

  return (
    <>
      {BLOCKS.map((block, i) => {
        const imageLeft = block.imageSide === "left";
        return (
          <section
            key={block.key}
            className={i % 2 === 0 ? "bg-brand-sky" : "bg-white"}
          >
            <div className={`${SECTOR_CONTAINER} py-16 lg:py-24`}>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <ImagePlaceholder
                  mask={imageLeft ? "arch-bl" : "arch-tr"}
                  className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} ${
                    imageLeft
                      ? "lg:order-1 lg:justify-self-end"
                      : "lg:order-2 lg:justify-self-start"
                  }`}
                />

                <div
                  className={`${SIDE_COLUMN} ${
                    imageLeft
                      ? "lg:order-2 lg:justify-self-start"
                      : "lg:order-1 lg:justify-self-end"
                  }`}
                >
                  <SectionHeading
                    allowWordBreaks={false}
                    description={
                      <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>
                        {t(`blocks.${block.key}.body`)}
                      </p>
                    }
                  >
                    {t(`blocks.${block.key}.title`)}
                  </SectionHeading>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
