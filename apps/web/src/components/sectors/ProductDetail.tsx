import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Photo } from "@/components/ui/Photo";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  SECTOR_CONTAINER,
  SIDE_COLUMN,
  SIDE_PHOTO_ASPECT,
} from "@/components/ui/textWidths";
import { BODY_TEXT } from "@/components/ui/typography";
import { SECTION_Y } from "@/components/ui/spacing";
import type {
  DetailItem,
  DetailSection,
  ProductDetail,
} from "@/config/productDetails";

/**
 * An insurance's detail page, reached from a sector (Figma `1341:9278`, CMR):
 * a pale band with the breadcrumb, title, intro and an arched photo; the sky
 * band with the "wat wordt gedekt?"-style sections; a navy call-to-action band;
 * then cards for the sector's other insurances. The footer follows from the
 * layout.
 */
export function ProductDetailPage({
  product,
  sector,
  image,
  others,
}: {
  product: ProductDetail;
  sector: { key: string; slug: string };
  /** The hero photo, resolved per sector by the route. */
  image?: string;
  /** The sector's other insurances with a page, in the sector's order. */
  others: ProductDetail[];
}) {
  return (
    <>
      <ProductHero product={product} sector={sector} image={image} />
      <ProductSections product={product} />
      <ProductCta productKey={product.key} />
      <OtherProducts sector={sector} others={others} />
    </>
  );
}

function ProductHero({
  product,
  sector,
  image,
}: {
  product: ProductDetail;
  sector: { key: string; slug: string };
  image?: string;
}) {
  const t = useTranslations("ProductDetail");
  const sectors = useTranslations("Sectors");
  const title = t(`${product.key}.title`);

  return (
    <section className="bg-brand-sky-soft">
      <div className={`${SECTOR_CONTAINER} pb-20 pt-10 lg:pb-28 lg:pt-12`}>
        <nav aria-label="Breadcrumb" className="text-xs font-bold uppercase tracking-wide text-brand-navy">
          <Link
            href={`/business/sectors/${sector.slug}`}
            className="underline-offset-4 hover:underline"
          >
            {sectors(sector.key)}
          </Link>
          <span aria-hidden className="mx-1.5">
            &gt;
          </span>
          <span aria-current="page">{title}</span>
        </nav>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          {/* The title goes in `above`, so the book icon hangs left of the whole
              block (title, heading, text) rather than under the title. The
              column is wider than SIDE_COLUMN by about the icon's width, so the
              text keeps its measure next to the icon. */}
          <div className="w-full max-w-lg lg:justify-self-end">
            <SectionHeading
              above={
                <h1 className="mb-4 text-4xl font-semibold uppercase leading-tight tracking-wide text-brand-navy sm:text-5xl lg:text-[45px] lg:leading-[55px]">
                  {title}
                </h1>
              }
              description={
                <p className={`mt-4 whitespace-pre-line ${BODY_TEXT} text-brand-ink`}>
                  {t(`${product.key}.intro.body`)}
                </p>
              }
              actions={
                <ButtonLink href="/contact">{t("contactCta")}</ButtonLink>
              }
            >
              {t(`${product.key}.intro.heading`)}
            </SectionHeading>
          </div>

          {/* The placeholder (keeping the arch) only shows where neither the page nor its sector block has a photo. */}
          {image ? (
            <Photo
              src={image}
              alt={title}
              mask="arch-tr"
              sizes="(min-width: 1024px) 28rem, 100vw"
              className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} lg:justify-self-start`}
            />
          ) : (
            <ImagePlaceholder
              mask="arch-tr"
              tone="navy"
              label={t("photoComing")}
              className={`${SIDE_PHOTO_ASPECT} w-full ${SIDE_COLUMN} lg:justify-self-start`}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function ProductSections({ product }: { product: ProductDetail }) {
  return (
    <section className="bg-brand-sky">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        {product.sections.map((section, i) => (
          <div key={section.key}>
            {/* A hairline between sections, as drawn between CMR's two. */}
            {i > 0 ? (
              <hr className="my-16 border-brand-navy/20 lg:my-20" />
            ) : null}
            <Section productKey={product.key} section={section} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Section({
  productKey,
  section,
}: {
  productKey: string;
  section: DetailSection;
}) {
  const t = useTranslations("ProductDetail");
  const base = `${productKey}.sections.${section.key}`;
  const lead = t.has(`${base}.lead`) ? t(`${base}.lead`) : null;
  // A long list of bare titles (fire's ten waarborgen) reads better in two columns.
  const twoColumns =
    section.items.length > 5 &&
    section.items.every((item) => !t.has(`${base}.items.${item.key}.body`));

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={`${SIDE_COLUMN} w-full lg:justify-self-end`}>
        <SectionHeading
          description={
            lead ? <p className={`mt-4 ${BODY_TEXT} text-brand-ink`}>{lead}</p> : undefined
          }
          actions={section.aside ? <Aside base={`${base}.aside`} kind={section.aside} /> : undefined}
        >
          {t(`${base}.title`)}
        </SectionHeading>
      </div>

      <ol
        className={`${SIDE_COLUMN} grid w-full gap-x-10 gap-y-8 lg:justify-self-start lg:gap-y-10 ${
          twoColumns ? "sm:max-w-xl sm:grid-cols-2" : ""
        }`}
      >
        {section.items.map((item, i) => (
          <Item
            key={item.key}
            base={`${base}.items.${item.key}`}
            item={item}
            marker={
              section.style === "numbered" ? (
                <span className="w-9 shrink-0 text-2xl font-semibold leading-none text-brand-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : (
                <ItemIcon kind={section.style} />
              )
            }
          />
        ))}
      </ol>
    </div>
  );
}

function Item({
  base,
  item,
  marker,
}: {
  base: string;
  item: DetailItem;
  marker: ReactNode;
}) {
  const t = useTranslations("ProductDetail");
  return (
    <li className="flex gap-4">
      {marker}
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold uppercase leading-snug tracking-wide text-brand-navy sm:text-lg">
          <span className="hyphens-auto">{t(`${base}.title`)}</span>
          {item.badge ? (
            <span className="rounded-full bg-brand-navy px-2.5 py-0.5 text-[0.625rem] font-bold tracking-wider text-white">
              {t(`badges.${item.badge}`)}
            </span>
          ) : null}
        </h3>
        {t.has(`${base}.body`) ? (
          <p className={`mt-2 ${BODY_TEXT} text-brand-ink`}>{t(`${base}.body`)}</p>
        ) : null}
      </div>
    </li>
  );
}

/** White disc with a navy check (covered), or a navy disc with a white plus (added). */
function ItemIcon({ kind }: { kind: "check" | "plus" }) {
  const check = kind === "check";
  return (
    <span
      aria-hidden
      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
        check ? "bg-white text-brand-navy" : "bg-brand-navy text-white"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
        {check ? (
          <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

/** The navy card under a section's lead: a key figure, or a short note. */
function Aside({ base, kind }: { base: string; kind: "stat" | "note" }) {
  const t = useTranslations("ProductDetail");
  const part = (key: string) => (t.has(`${base}.${key}`) ? t(`${base}.${key}`) : null);
  const label = part("label");

  return (
    <div className="max-w-xs rounded-tr-[4rem] bg-brand-navy px-8 py-8 text-white">
      {label ? (
        <p className="text-xs font-medium uppercase tracking-widest text-white/80">{label}</p>
      ) : null}
      {kind === "stat" ? (
        <>
          <p className="mt-3 text-4xl font-bold tracking-tight">{part("value")}</p>
          <p className="mt-1 text-sm text-white/80">{part("caption")}</p>
        </>
      ) : (
        <>
          {part("title") ? (
            <p className={`${label ? "mt-3" : ""} text-lg font-semibold uppercase leading-snug tracking-wide`}>
              {part("title")}
            </p>
          ) : null}
          {part("text") ? (
            <p className={`mt-3 ${BODY_TEXT} text-white/80`}>{part("text")}</p>
          ) : null}
        </>
      )}
    </div>
  );
}

function ProductCta({ productKey }: { productKey: string }) {
  const t = useTranslations("ProductDetail");
  const body = t.has(`${productKey}.cta.body`) ? t(`${productKey}.cta.body`) : t("ctaBody");

  return (
    <section className="bg-brand-navy">
      <div className={`${SECTOR_CONTAINER} py-20 text-center text-white lg:py-24`}>
        <h2 className="text-xl font-semibold uppercase tracking-wide sm:text-2xl">
          {t(`${productKey}.cta.heading`)}
        </h2>
        <p className={`mx-auto mt-4 max-w-md ${BODY_TEXT} text-white/80`}>{body}</p>
        <ButtonLink href="/contact" variant="light" className="mt-8 min-w-48">
          {t("ctaButton")}
        </ButtonLink>
      </div>
    </section>
  );
}

function OtherProducts({
  sector,
  others,
}: {
  sector: { key: string; slug: string };
  others: ProductDetail[];
}) {
  const t = useTranslations("ProductDetail");
  const heading = t.has(`otherHeadingBySector.${sector.key}`)
    ? t(`otherHeadingBySector.${sector.key}`)
    : t("otherHeading");

  return (
    <section className="bg-white">
      <div className={`${SECTOR_CONTAINER} ${SECTION_Y}`}>
        <h2 className="max-w-lg text-xl font-semibold uppercase leading-tight tracking-wide text-brand-navy sm:text-2xl">
          {heading}
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {others.map((product, i) => (
            <ProductCard
              key={product.key}
              index={i + 1}
              href={`/business/sectors/${sector.slug}/${product.slug}`}
              title={t(`${product.key}.title`)}
              teaser={t(`${product.key}.teaser`)}
              moreLabel={t("moreAbout", { title: t(`${product.key}.title`) })}
            />
          ))}
          <AdviceCard />
        </div>
      </div>
    </section>
  );
}

/** The navy "Advies op maat" card that closes the row, arched like the cards. */
function AdviceCard() {
  const t = useTranslations("Home.insurances");
  return (
    <div className="flex min-h-64 flex-col rounded-tr-[4.5rem] bg-brand-navy p-5 text-white sm:p-6">
      <h3 className="mt-[3.25rem] text-lg font-semibold uppercase leading-snug tracking-wide">
        {t("advice.title")}
      </h3>
      <p className={`mt-4 flex-1 ${BODY_TEXT} text-white/80`}>{t("advice.body")}</p>
      <Link
        href="/contact"
        className="mt-6 text-sm font-bold text-white underline underline-offset-4"
      >
        {t("advice.cta")}
      </Link>
    </div>
  );
}

/**
 * A numbered insurance card with the arch top-right and an arrow button. The
 * sector page's "specifieke verzekeringen" use the same card on white.
 */
export function ProductCard({
  index,
  href,
  title,
  teaser,
  moreLabel,
  tone = "sky",
}: {
  index: number;
  href: string;
  title: string;
  teaser: string;
  moreLabel: string;
  tone?: "sky" | "white";
}) {
  return (
    <Link
      href={href}
      aria-label={moreLabel}
      className={`group flex min-h-64 flex-col rounded-tr-[4.5rem] p-5 sm:p-6 ${
        tone === "sky" ? "bg-brand-sky-soft" : "bg-white"
      }`}
    >
      <span className="text-4xl font-semibold leading-none text-brand-steel">
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="mt-5 hyphens-auto text-lg font-semibold uppercase leading-snug tracking-wide text-brand-navy [overflow-wrap:anywhere]">
        {title}
      </h3>
      <p className={`mt-4 flex-1 ${BODY_TEXT} text-brand-ink`}>{teaser}</p>
      <span
        aria-hidden
        className="mt-6 flex h-8 w-8 items-center justify-center self-end rounded-full bg-brand-navy text-white transition-colors group-hover:bg-brand-blue"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
