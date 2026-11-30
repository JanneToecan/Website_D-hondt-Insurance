import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BODY_TEXT } from "@/components/ui/typography";

type Office = {
  key: "brugge" | "moeskroen" | "warsaw";
  /** Address lines (proper nouns — not translated); the first is the firm. */
  address: string[];
  /** Where the address opens: Google Maps, which on a phone hands over to the
   *  maps app for navigation (meeting 2026-10-19). Defaults to a search for the
   *  address; Warsaw has its own pin. */
  map?: string;
  /** The partner's own site, where there is one. */
  website?: string;
};

function mapHref(office: Office): string {
  return (
    office.map ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address.join(", "))}`
  );
}

const OFFICES: Office[] = [
  {
    key: "brugge",
    address: ["D'hondt Insurance", "Gistelse Steenweg 302 / 0001", "8200 Brugge"],
  },
  {
    key: "moeskroen",
    address: ["FVC Verzekeringen", "Drève Gustave Fache 3/1", "7700 Moeskroen"],
    website: "https://www.fvc-verzekeringen.be/nl-be#",
  },
  {
    key: "warsaw",
    address: ["RMC Poland Sp. z.a.o. Skylight", "59 Zlota Street", "00-120 Warsaw"],
    map: "https://maps.app.goo.gl/urWyZt3RQkv2359QA",
  },
];

/**
 * "Onze kantoren" (Figma `1335:1987`): on sky, the heading and intro, then a
 * map of the offices beside their addresses.
 *
 * The map is Janne's artwork (2026-10-15): Belgium and Poland side by side with
 * the pins and city names drawn in, so they are not translated.
 */
export function ContactOffices() {
  const t = useTranslations("Contact");

  return (
    <section className="bg-brand-sky py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <SectionHeading>{t("offices.eyebrow")}</SectionHeading>
          <p className={`max-w-sm ${BODY_TEXT} text-brand-ink`}>{t("offices.intro")}</p>
        </div>

        {/* The address column is as wide as the intro's max-w-sm, so the
            addresses start on the same line as the intro text (Janne,
            2026-10-19). */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
          <Photo
            src="/images/contact/office-map.webp"
            alt={t("offices.mapLabel")}
            mask="none"
            sizes="(min-width: 1024px) 55vw, 100vw"
            imgClassName="object-contain"
            className="aspect-[3048/2268] w-full lg:ml-[2.43rem] lg:w-[calc(100%_-_2.43rem)]"
          />

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 lg:grid-cols-1">
            {OFFICES.map((office) => (
              <div key={office.key}>
                <h3 className="text-lg font-semibold uppercase tracking-wide text-brand-navy">
                  {t(`offices.${office.key}`)}
                </h3>
                <address className="mt-3 text-sm not-italic text-brand-ink">
                  <a
                    href={mapHref(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t("offices.viewOnMap")}
                    className="group block space-y-0.5"
                  >
                    {office.address.map((line, i) => (
                      <span
                        key={line}
                        className={`block ${
                          i === 0
                            ? "font-semibold text-brand-navy"
                            : "underline decoration-brand-navy/30 underline-offset-4 group-hover:decoration-brand-navy"
                        }`}
                      >
                        {line}
                        {i === office.address.length - 1 ? (
                          <span aria-hidden="true" className="ml-1.5 inline-block text-brand-navy no-underline transition-transform group-hover:translate-x-0.5">
                            &rarr;
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </a>
                </address>
                {office.website ? (
                  <a
                    href={office.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-bold text-brand-navy underline underline-offset-4 hover:decoration-2"
                  >
                    {t("offices.visitWebsite")}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
