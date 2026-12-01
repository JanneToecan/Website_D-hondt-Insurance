import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";
import { getLegalDoc } from "@/config/legal";
import { routing } from "@/i18n/routing";

/**
 * Shared layout for Privacy, Cookies, Disclaimer and MiFID.
 *
 * Content is stored as **blocks** — `{ t: "p" | "li", v }` — because the source
 * documents mix prose with long bullet lists (the privacy notice's list of data
 * categories runs to dozens of items). Consecutive `li` blocks are grouped into
 * one `<ul>` so the markup is real lists rather than paragraphs that look like
 * lists.
 */
// `id` makes a paragraph a link target, e.g. MiFID's complaints paragraph
// (`/mifid#complaints`, linked from the footer).
type Block = { t: "p" | "li"; v: string; id?: string };

export function LegalPage({ docKey }: { docKey: string }) {
  const doc = getLegalDoc(docKey);
  const t = useTranslations("Legal");
  const locale = useLocale();

  if (!doc) return null;

  const intro = readBlocks(t.raw(`${doc.key}.intro`));
  // The documents are copied from the live site and only exist in Dutch. Other
  // locales translate the title, lead and notes, but show the body in Dutch (it
  // falls back via the nl deep-merge) and say so, rather than machine-translating
  // legal text nobody at D'hondt has approved.
  const hasBody = intro.length > 0 || doc.sections.length > 0;
  const dutchOnly = hasBody && locale !== routing.defaultLocale;

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container className="max-w-3xl">
        {/* The whole document goes *inside* SectionHeading rather than beside
            it, so every line — lead, body and the closing contact note — shares
            one left outline and the book icon hangs to the left of the block as
            a whole. Rendering these as siblings leaves the lead indented to the
            title text while everything below sits under the icon. */}
        <SectionHeading
          as="h1"
          description={
            <>
              <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>
                {t(`${doc.key}.lead`)}
              </p>

              {doc.placeholder ? (
                // Loud on purpose. A regulated firm's legal page that quietly
                // showed filler would be worse than an admittedly unfinished one.
                <p
                  role="note"
                  className={`mt-8 rounded-xl border border-amber-300 bg-amber-50 p-4 ${BODY_TEXT} text-amber-900`}
                >
                  {t("placeholderNotice")}
                </p>
              ) : null}

              {dutchOnly ? (
                <p
                  role="note"
                  className={`mt-8 rounded-xl border border-brand-line bg-brand-sky-soft p-4 ${BODY_TEXT} text-brand-ink`}
                >
                  {t("dutchOnlyNotice")}
                </p>
              ) : null}

              <div lang={dutchOnly ? routing.defaultLocale : undefined}>
                {intro.length > 0 ? (
                  <Blocks blocks={intro} className="mt-10" />
                ) : null}

                <div className="mt-10 space-y-10">
                  {doc.sections.map((section) => (
                    <article key={section}>
                      <h2 className="text-base font-semibold uppercase tracking-wide text-brand-navy">
                        {t(`${doc.key}.sections.${section}.heading`)}
                      </h2>
                      <Blocks
                        blocks={readBlocks(
                          t.raw(`${doc.key}.sections.${section}.blocks`),
                        )}
                        className="mt-3"
                      />
                    </article>
                  ))}
                </div>
              </div>

              <p
                className={`mt-12 border-t border-brand-line pt-6 ${BODY_TEXT} text-brand-muted`}
              >
                {t("contact")}
              </p>
            </>
          }
        >
          {t(`${doc.key}.title`)}
        </SectionHeading>
      </Container>
    </section>
  );
}

function readBlocks(raw: unknown): Block[] {
  return Array.isArray(raw) ? (raw as Block[]) : [];
}

function Blocks({
  blocks,
  className = "",
}: {
  blocks: Block[];
  className?: string;
}) {
  const groups: (Block | Block[])[] = [];
  for (const block of blocks) {
    const last = groups[groups.length - 1];
    if (block.t === "li" && Array.isArray(last)) last.push(block);
    else if (block.t === "li") groups.push([block]);
    else groups.push(block);
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {groups.map((group, index) =>
        Array.isArray(group) ? (
          <ul key={index} className="space-y-1.5 pl-1">
            {group.map((item, itemIndex) => (
              <li
                key={itemIndex}
                className={`flex gap-3 ${BODY_TEXT} text-brand-slate`}
              >
                <span
                  aria-hidden
                  className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy"
                />
                <span>{item.v}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p
            key={index}
            id={group.id}
            className={`scroll-mt-32 ${BODY_TEXT} text-brand-slate`}
          >
            {group.v}
          </p>
        ),
      )}
    </div>
  );
}
