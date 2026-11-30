import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTOR_CONTAINER } from "@/components/ui/textWidths";
import { BODY_TEXT, CARD_TEXT, HEADING_ICON_INSET } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";
import { OtherPersonalInsurances } from "@/components/insurances/OtherPersonalInsurances";
import { InsuranceHero } from "@/components/insurances/InsuranceHero";
import type {
  PersonalInsurance,
  PersonalItem,
  PersonalSection,
  PersonalTier,
} from "@/config/insurances";

type T = ReturnType<typeof useTranslations>;

/**
 * A personal insurance page (Figma `1345:16162` and its siblings): a navy hero
 * with the title and a three-column intro, the insurance's bands in config
 * order, a centred call to action, then the other personal insurances.
 * The site-wide "Benieuwd…" band and the footer follow from the layout.
 */
export function PersonalInsurancePage({ insurance }: { insurance: PersonalInsurance }) {
  const t = useTranslations(`PersonalInsurance.${insurance.key}`);
  const labels = useTranslations("Insurances");

  return (
    <>
      <InsuranceHero
        audience="personal"
        title={labels(`${insurance.key}.label`)}
        heading={t("heading")}
        body={t("body")}
        body2={t("body2")}
      />
      {insurance.sections.map((section) => (
        <Band
          key={section.kind === "notes" ? "notes" : section.key}
          section={section}
          image={insurance.image}
          t={t}
        />
      ))}
      {/* The call to action takes the opposite tone of the band above it, as in
          every frame: sky after the navy photo band, navy after a sky one. */}
      <Cta
        heading={t("cta")}
        tone={insurance.sections.at(-1)?.kind === "spotlight" ? "sky" : "navy"}
      />
      <OtherPersonalInsurances current={insurance.key} />
    </>
  );
}

function Band({
  section,
  image,
  t,
}: {
  section: PersonalSection;
  image?: string;
  t: T;
}) {
  switch (section.kind) {
    case "cards":
      return <Cards base={`sections.${section.key}`} items={section.items} t={t} />;
    case "spotlight":
      return (
        <Spotlight base={`sections.${section.key}`} items={section.items} image={image} t={t} />
      );
    case "options":
      return <Options base={`sections.${section.key}`} items={section.items} t={t} />;
    case "tiers":
      return <Tiers base={`sections.${section.key}`} tiers={section.tiers} t={t} />;
    case "notes":
      return <Notes t={t} />;
  }
}

/** Optional copy: `null` when the key is absent, so the markup can drop it. */
const maybe = (t: T, key: string) => (t.has(key) ? t(key) : null);

/** Book-marked title on the left, the lead in a narrow column on the right. */
function BandHeader({
  title,
  lead,
  tone = "navy",
}: {
  title: string;
  lead: string | null;
  tone?: "navy" | "light";
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
      <SectionHeading tone={tone} className="max-w-xl">
        {title}
      </SectionHeading>
      {lead ? (
        <p
          className={`max-w-xs ${BODY_TEXT} ${tone === "light" ? "text-white/85" : "text-brand-ink"}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

function Cards({ base, items, t }: { base: string; items: PersonalItem[]; t: T }) {
  const shared = useTranslations("PersonalInsurance.shared");

  return (
    <section className="bg-white">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <BandHeader title={t(`${base}.title`)} lead={maybe(t, `${base}.lead`)} />

        {/* From the title text (past the book icon) to the lead's right edge.
            Four cards (pension's pillars) sit in one row, as drawn. */}
        <ol
          className={`mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-20 ${
            items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          } ${HEADING_ICON_INSET}`}
        >
          {items.map((item, i) => {
            const body = maybe(t, `${base}.items.${item.key}.body`);
            // A "help" card is where we step in (pension's 2nd and 3rd
            // pillars): navy, with a white "Wij helpen u verder" button.
            const help = item.badge === "help";
            return (
              <li
                key={item.key}
                className={`flex min-h-48 flex-col rounded-tr-[5rem] px-6 pb-8 pt-6 ${
                  help ? "bg-brand-navy text-white" : "bg-brand-sky-soft text-brand-navy"
                }`}
              >
                <span
                  className={`text-4xl font-semibold leading-none lg:text-[40px] ${
                    help ? "text-white/60" : "text-brand-steel"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 hyphens-auto text-lg font-semibold [overflow-wrap:anywhere] uppercase leading-snug tracking-wide lg:text-[23px]">
                  {t(`${base}.items.${item.key}.title`)}
                </h3>
                {body ? (
                  <p className={`mt-4 ${CARD_TEXT} ${help ? "text-white/85" : "text-brand-ink"}`}>
                    {body}
                  </p>
                ) : null}
                {help ? (
                  <span className="mt-auto self-start pt-6">
                    <ButtonLink href="/contact" variant="light">
                      {shared(`badges.${item.badge}`)}
                    </ButtonLink>
                  </span>
                ) : item.badge ? (
                  <span className="mt-auto self-start pt-6">
                    <span className="inline-block rounded-full bg-brand-navy px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">
                      {shared(`badges.${item.badge}`)}
                    </span>
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Spotlight({
  base,
  items,
  image,
  t,
}: {
  base: string;
  items: string[];
  image?: string;
  t: T;
}) {
  const shared = useTranslations("PersonalInsurance.shared");
  const title = t(`${base}.title`);
  const lead = maybe(t, `${base}.lead`);
  // ~645px tall at 1512 in the frame (`1232:1159`), so the cap sits above that.
  const photoBox = "h-[42vw] max-h-[40rem] min-h-64 w-full";

  return (
    <section className="bg-brand-navy">
      {image ? (
        <Photo src={image} alt={title} mask="none" sizes="100vw" className={photoBox} />
      ) : (
        <ImagePlaceholder mask="none" tone="navy" className={`${photoBox} bg-brand-navy-soft`} />
      )}

      <div
        className={`${SECTOR_CONTAINER} grid grid-cols-1 gap-14 pb-20 lg:grid-cols-2 lg:gap-20 lg:pb-24`}
      >
        {/* The card rises out of the photo, as drawn: it overlaps its bottom
            edge by a fixed amount and sits flush on the navy below. Sized off
            the frame at 1512: ~537px wide, ~150px over the photo. `self-start`
            keeps it at its own height; stretched to the checklist beside it, it
            came out ~100px taller than drawn. */}
        <div className="relative z-10 -mt-24 max-w-[33.5rem] self-start rounded-tr-[6rem] bg-white px-8 py-10 sm:-mt-32 sm:px-12 sm:py-16 lg:-mt-[9.5rem]">
          {/* Poppins 600 at 32px in the frame, on a ~48px line. */}
          <h2 className="text-xl font-semibold uppercase leading-tight tracking-wide text-brand-navy sm:text-2xl lg:text-[2rem] lg:leading-normal">
            {title}
          </h2>
          {lead ? (
            <p className={`mt-6 whitespace-pre-line ${CARD_TEXT} text-brand-ink`}>{lead}</p>
          ) : null}
          {/* A long label ("vraag een offerte voor uw oldtimer") may wrap on a
              phone rather than push the card past the screen. */}
          <ButtonLink href="/contact" className="mt-8 text-center whitespace-normal! sm:whitespace-nowrap!">
            {maybe(t, `${base}.button`) ?? shared("contact")}
          </ButtonLink>
        </div>

        <ul className="grid content-start gap-10 lg:pt-16">
          {items.map((item) => (
            <Check
              key={item}
              title={t(`${base}.items.${item}.title`)}
              body={maybe(t, `${base}.items.${item}.body`)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Check({ title, body }: { title: string; body: string | null }) {
  return (
    <li className="flex max-w-md gap-4 text-white">
      <span
        aria-hidden
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-brand-navy"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="min-w-0">
        <h3 className="hyphens-auto text-lg font-semibold uppercase leading-snug tracking-wide [overflow-wrap:anywhere] sm:text-xl lg:text-[25px]">
          {title}
        </h3>
        {body ? <p className={`mt-2 ${CARD_TEXT} text-white/80`}>{body}</p> : null}
      </div>
    </li>
  );
}

function Options({ base, items, t }: { base: string; items: string[]; t: T }) {
  const shared = useTranslations("PersonalInsurance.shared");

  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <BandHeader title={t(`${base}.title`)} lead={maybe(t, `${base}.lead`)} />

        {/* Aligned like the numbered cards: title text to the lead's right edge. */}
        <div className={`mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:mt-20 ${HEADING_ICON_INSET}`}>
          {items.map((item, i) => {
            const dark = i % 2 === 1;
            return (
              <div
                key={item}
                className={`rounded-tr-[6rem] px-8 pb-12 pt-14 sm:px-12 ${
                  dark ? "bg-brand-navy text-white" : "bg-white text-brand-navy"
                }`}
              >
                <p
                  className={`text-xs font-medium uppercase tracking-widest ${
                    dark ? "text-white/60" : "text-brand-steel"
                  }`}
                >
                  {shared("option", { number: i + 1 })}
                </p>
                <h3 className="mt-4 text-xl font-semibold uppercase leading-snug tracking-wide sm:text-2xl lg:text-[23px]">
                  {t(`${base}.items.${item}.title`)}
                </h3>
                <p className={`mt-4 ${CARD_TEXT} ${dark ? "text-white/80" : "text-brand-ink"}`}>
                  {t(`${base}.items.${item}.body`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * The car page's "Bouw uw autoverzekering op" (Figma `1232:1502`, from the
 * 2026-10-16 board export): on white, three steps that rise like a staircase,
 * bottoms aligned, from the compulsory minimum to omnium. Each steps up in tone
 * too (pale, sky, navy). Inside: the number, a small label and the title; the
 * first carries a "Verplicht" pill, the second its extras as white chips, the
 * third its two omnium options split by rules.
 */
const TIER_TONES = [
  "bg-brand-sky-soft text-brand-navy",
  "bg-brand-sky text-brand-navy",
  "bg-brand-navy text-white",
];
/** The staircase: ~346, 454 and 558px tall at 1512 in the frame. */
const TIER_HEIGHTS = ["lg:min-h-[21.5rem]", "lg:min-h-[28.5rem]", "lg:min-h-[35rem]"];

function Tiers({ base, tiers, t }: { base: string; tiers: PersonalTier[]; t: T }) {
  const shared = useTranslations("PersonalInsurance.shared");

  return (
    <section className="bg-white">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <BandHeader title={t(`${base}.title`)} lead={maybe(t, `${base}.lead`)} />

        <ol
          className={`mt-12 grid grid-cols-1 gap-3 lg:mt-20 lg:grid-cols-3 lg:items-end ${HEADING_ICON_INSET}`}
        >
          {tiers.map((tier, i) => {
            const dark = i === tiers.length - 1;
            const tb = `${base}.tiers.${tier.key}`;
            return (
              <li
                key={tier.key}
                className={`flex flex-col justify-end rounded-tr-[5rem] px-7 pb-8 pt-8 ${
                  TIER_TONES[i] ?? TIER_TONES[0]
                } ${TIER_HEIGHTS[i] ?? ""}`}
              >
                <span
                  className={`text-4xl font-semibold leading-none lg:text-[40px] ${
                    dark ? "text-white/60" : "text-brand-steel"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  className={`mt-2 text-[0.65rem] font-medium uppercase tracking-widest lg:text-xs ${
                    dark ? "text-white/60" : "text-brand-steel"
                  }`}
                >
                  {t(`${tb}.eyebrow`)}
                </p>
                <h3 className="mt-4 hyphens-auto text-xl font-semibold uppercase leading-snug tracking-wide lg:text-[23px]">
                  {t(`${tb}.title`)}
                </h3>
                <p className={`mt-6 ${CARD_TEXT} ${dark ? "text-white/80" : "text-brand-ink"}`}>
                  {t(`${tb}.body`)}
                </p>

                {tier.badge ? (
                  <span className="mt-6 self-start rounded-full bg-brand-navy px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
                    {shared(`badges.${tier.badge}`)}
                  </span>
                ) : null}

                {tier.list ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {tier.list.map((x) => (
                      <li
                        key={x}
                        className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-xs font-semibold text-brand-navy"
                      >
                        <Plus />
                        {t(`${tb}.list.${x}`)}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {tier.options ? (
                  <div className="mt-6 grid gap-5">
                    {tier.options.map((o) => (
                      <div key={o} className="border-t border-white/25 pt-5">
                        <h4 className="text-base font-semibold uppercase tracking-wide">
                          {t(`${tb}.options.${o}.title`)}
                        </h4>
                        <p className={`mt-2 ${CARD_TEXT} text-white/80`}>
                          {t(`${tb}.options.${o}.body`)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** The navy plus at the start of an extras chip. */
function Plus() {
  return (
    <span
      aria-hidden
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white"
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/**
 * "Bijzondere situaties" (Figma `1232:1159` and siblings, from the 2026-10-16
 * board export): on sky, the book-marked heading, then two columns from the
 * heading text. Left: the question large, its key words marked in white, the
 * lead and the navy button. Right: a navy card, "Aanvullende waarborgen" as a
 * small label over the extras text, its key words in bold. The marked and bold
 * words are `<mark>` / `<b>` tags in the copy, so each page sets its own.
 */
function Notes({ t }: { t: T }) {
  const shared = useTranslations("PersonalInsurance.shared");
  const extras = t.has("extras");
  const special = t.has("special.question");

  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <SectionHeading>{shared("specialTitle")}</SectionHeading>

        <div
          className={`mt-12 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-2 lg:gap-20 ${HEADING_ICON_INSET}`}
        >
          {special ? (
            <div className="max-w-[30rem]">
              <p className="text-lg font-semibold leading-[1.75] text-brand-navy sm:text-xl lg:text-[22px] lg:leading-[38px]">
                {t.rich("special.question", {
                  mark: (chunks) => (
                    <mark className="bg-white px-1 text-brand-navy [box-decoration-break:clone]">
                      {chunks}
                    </mark>
                  ),
                })}
              </p>
              <p className={`mt-4 max-w-sm ${BODY_TEXT} text-brand-ink`}>{t("special.lead")}</p>
              <ButtonLink href="/contact" className="mt-6">
                {shared("specialButton")}
              </ButtonLink>
            </div>
          ) : null}

          {extras ? (
            <div className="w-full max-w-sm rounded-tr-[5rem] bg-brand-navy px-6 pb-10 pt-11 text-white sm:px-8">
              {/* 80px top-right radius, traced off the board export (2026-10-16). */}
              <p className="text-[0.65rem] font-normal uppercase tracking-widest text-white/70 lg:text-xs">
                {shared("extrasTitle")}
              </p>
              <p className="mt-3 text-base leading-normal sm:text-lg lg:text-xl lg:leading-[1.45]">
                {t.rich("extras", {
                  b: (chunks) => <strong className="font-semibold">{chunks}</strong>,
                })}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Centred closing call to action, in the opposite tone of the band above it:
 * sky with a navy button after the navy photo band, navy with a white button
 * after a sky band.
 */
function Cta({ heading, tone }: { heading: string; tone: "navy" | "sky" }) {
  const shared = useTranslations("PersonalInsurance.shared");
  const navy = tone === "navy";

  return (
    <section className={navy ? "bg-brand-navy text-white" : "bg-brand-sky text-brand-navy"}>
      <div className={`${SECTOR_CONTAINER} py-20 text-center lg:py-24`}>
        <h2 className="text-xl font-semibold uppercase tracking-wide sm:text-2xl lg:text-[25px] lg:leading-[34px]">
          {heading}
        </h2>
        <p className={`mx-auto mt-4 max-w-md ${BODY_TEXT} ${navy ? "text-white/80" : "text-brand-ink"}`}>
          {shared("ctaBody")}
        </p>
        <ButtonLink href="/contact" variant={navy ? "light" : "primary"} className="mt-8 min-w-48">
          {shared("contact")}
        </ButtonLink>
      </div>
    </section>
  );
}
