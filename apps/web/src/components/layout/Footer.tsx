import { Fragment, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { DEFAULT_AUDIENCE } from "@/config/audiences";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { PILL } from "@/components/ui/ButtonLink";

const MENU = [
  { key: "insurances", href: `/${DEFAULT_AUDIENCE}/insurances` },
  { key: "approach", href: "/approach" },
  { key: "about", href: "/about" },
  { key: "jobs", href: "/jobs" },
  { key: "news", href: "/news" },
  { key: "contact", href: "/contact" },
];

// Product/tool names are proper nouns — not translated.
const TOOLS = ["Mobility", "Mobiss", "Toecan", "Building", "Klantenzone", "Sector catalog"];

// The page names are proper nouns and stay as they are; "Klachten" is a word,
// so it is translated (`Footer.complaints`). It points at the complaints
// paragraph (Ombudsman) on the MiFID page (client request, 2026-11-28).
const LEGAL: { label?: string; key?: "complaints"; href: string }[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "MiFID", href: "/mifid" },
  { key: "complaints", href: "/mifid#complaints" },
];

// Brand glyphs (24×24, currentColor) for the footer social row.
type IconProps = { className?: string };

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.311.975.975 1.249 2.242 1.311 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.336 2.633-1.311 3.608-.975.975-2.242 1.249-3.608 1.311-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.336-3.608-1.311-.975-.975-1.249-2.242-1.311-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.336-2.633 1.311-3.608.975-.975 2.242-1.249 3.608-1.311 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function FooterAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className="group inline-flex flex-wrap items-baseline gap-x-2">
      <span className="font-semibold uppercase tracking-widest text-white">{label}</span>
      <span className="underline decoration-brand-sky/40 underline-offset-4 transition-colors group-hover:text-white group-hover:decoration-white">
        {children}
      </span>
      <span aria-hidden="true" className="text-white transition-transform group-hover:translate-x-1">
        &rarr;
      </span>
    </a>
  );
}

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedInIcon },
];

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="bg-brand-navy text-white">
      <Container className="py-16">
        {/* Logo hugs the left edge; the three link columns are grouped right. */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* -mt-16 cancels the Container's pt-16 so the wordmark's bar runs to
              the footer's top edge, as it does in the header. On mobile the logo
              spans the full page width (per Figma); from `md` it shrinks back to a
              fixed height and sits in the left column beside the link groups. */}
          <div className="-mt-16">
            <Logo tone="light" className="h-auto w-full lg:h-44 lg:w-auto" />
          </div>

          {/* Mobile: MENU + ONZE TOOLS share a 2-col row, hours drops full-width
              beneath them (per the mobile frame). From `md`, auto-cols-max lays all
              three out content-width so the last ends flush with the right edge. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:auto-cols-max lg:grid-flow-col lg:grid-cols-none lg:gap-12 xl:gap-24">
            <nav aria-label={t("menu")}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                {t("menu")}
              </h3>
              <ul className="mt-7 space-y-3.5 text-[13px]">
                {MENU.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className="text-brand-sky hover:text-white">
                      {nav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                {t("toolsHeading")}
              </h3>
              <ul className="mt-7 space-y-3.5 text-[13px]">
                {TOOLS.map((tool) => (
                  <li key={tool}>
                    <Link href="/tools" className="text-brand-sky hover:text-white">
                      {tool}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-auto">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                {t("hours")}
              </h3>
              {/* Weekday + weekend groups sit side by side on mobile (where this
                  block is full-width), then stack into one column from `md`. */}
              <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-6 text-[13px] text-brand-sky lg:grid-cols-1 lg:gap-y-3">
                <div className="space-y-3">
                  <dt className="font-semibold text-white">{t("weekdays")}</dt>
                  <dd>8u30 - 12u30</dd>
                  <dd>13u00 - 17u00</dd>
                </div>
                <div className="space-y-3">
                  <dt className="font-semibold text-white">{t("weekend")}</dt>
                  <dd>{t("closed")}</dd>
                  <dd className="font-semibold text-white">{t("support")}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Mobile order (via `order-*`): newsletter button, then the contact block,
            then the socials pinned bottom-right — per the mobile frame. From `md`
            it becomes a 2-col grid: contact on the left spanning both rows, the
            newsletter top-right, and the socials bottom-right (level with the
            contact block's FSMA line). */}
        <div className="mt-16 flex flex-col gap-8 pt-8 md:grid md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-8">
          <div className="order-1 md:order-none md:col-start-2 md:row-start-1 md:justify-self-end">
            <Link
              href="/newsletter"
              className={`${PILL} bg-brand-sky text-brand-navy hover:bg-white max-[359px]:whitespace-normal max-[359px]:text-center`}
            >
              {t("newsletter")}
            </Link>
          </div>

          <div className="order-2 text-[13px] md:order-none md:col-start-1 md:row-span-2 md:row-start-1">
            {/* Balanced, the two lines split evenly ("… voor u / kunnen
                betekenen?") instead of leaving one word on the second line
                (Janne, 2026-10-19). */}
            <p className="text-balance text-2xl font-semibold uppercase tracking-wide text-white">
              {t("reach")}
            </p>
            {/* Each line is one link, label, value and arrow together, so it
                reads as a button (meeting 2026-10-19: "Mail us ->"). */}
            <div className="mt-7 space-y-3.5 text-brand-sky">
              <p>
                <FooterAction href="mailto:info@dhondt-insurance.com" label={t("mailUs")}>
                  info@dhondt-insurance.com
                </FooterAction>
              </p>
              <p>
                <FooterAction href="tel:+3250461046" label={t("callUs")}>
                  +32 50 46 10 46
                </FooterAction>
              </p>
              <p className="text-brand-steel">Gistelse Steenweg 302 / 0001, 8200 Brugge</p>
              <p className="text-brand-steel">FSMA: 0451 836 292</p>
            </div>
          </div>

          <div className="order-3 flex justify-end gap-5 text-brand-sky md:order-none md:col-start-2 md:row-start-2 md:self-end md:justify-self-end">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="transition-colors hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div>
        <Container className="flex flex-col gap-2 py-4 text-xs text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <span>RPR: Gent, afdeling Brugge</span>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2026 D&apos;hondt Insurance</span>
            {/* The first dash only separates the links from the © line when they
                share a line; stacked on a phone it would dangle. */}
            <nav
              className="flex flex-wrap items-center gap-x-2 gap-y-1 [&>span:first-child]:hidden lg:[&>span:first-child]:inline"
              aria-label="Legal"
            >
              {LEGAL.map((item) => (
                <Fragment key={item.href}>
                  {/* Decorative separator — also divides the links from the © line. */}
                  <span aria-hidden="true" className="text-white/40">
                    -
                  </span>
                  <Link
                    href={item.href}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {item.key ? t(item.key) : item.label}
                  </Link>
                </Fragment>
              ))}
            </nav>
          </div>
          <span>Website by Janne Claeys</span>
        </Container>
      </div>
    </footer>
  );
}
