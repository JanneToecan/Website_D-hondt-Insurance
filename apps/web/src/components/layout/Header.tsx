"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import {
  AUDIENCES,
  DEFAULT_AUDIENCE,
  isAudience,
  type Audience,
} from "@/config/audiences";
import { SECTORS } from "@/config/sectors";
import { BUSINESS_INSURANCES, PERSONAL_INSURANCES } from "@/config/insurances";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

/** Which main-nav trigger currently owns the open overlay panel. */
type Panel = "sectors" | "personal";

/**
 * The audience the visitor last browsed, so pages without one in the URL
 * (claim, contact, about, jobs, news) keep their choice instead of falling back
 * to Ondernemer (Janne, 2026-10-16: "als particulier naar schadeaangifte
 * switcht het plots naar ondernemer"). A per-browser convenience, so plain
 * localStorage; any failure just means the default.
 */
const AUDIENCE_KEY = "dhondt-audience";

function readStoredAudience(): Audience | null {
  try {
    const value = window.localStorage.getItem(AUDIENCE_KEY);
    return value !== null && isAudience(value) ? value : null;
  } catch {
    return null;
  }
}

/** True on the nav target itself and on any page nested beneath it. */
function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const t = useTranslations("Nav");
  const tSectors = useTranslations("Sectors");
  const tInsurances = useTranslations("Insurances");
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const urlAudience = isAudience(segments[0]) ? segments[0] : null;
  // Read after hydration (the server snapshot is null), so the server render
  // and the first client render agree.
  const storedAudience = useSyncExternalStore(
    () => () => {},
    readStoredAudience,
    () => null,
  );
  const audience: Audience = urlAudience ?? storedAudience ?? DEFAULT_AUDIENCE;

  useEffect(() => {
    if (!urlAudience) return;
    try {
      window.localStorage.setItem(AUDIENCE_KEY, urlAudience);
    } catch {
      // Storage blocked (private mode): the URL still decides on audience pages.
    }
  }, [urlAudience]);

  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  const close = () => setOpenPanel(null);

  // Mobile drawer (below lg): its own open state + which primary row is expanded.
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<
    "sectors" | "insurances" | "personalInsurances" | null
  >(null);
  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSubmenu(null);
  };

  // Close the desktop overlay on Escape (and the mobile drawer if it's open).
  useEffect(() => {
    if (!openPanel && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        closeMobile();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openPanel, mobileOpen]);

  // Lock body scroll while the full-height mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Sectoren only applies to the business audience (per the wireframes). On
  // Particulier the insurances item is "Persoonlijke verzekeringen" and is the
  // one that opens the panel, as Sectoren does on Ondernemer (client feedback,
  // 2026-10-15; not in the Figma frames).
  const mainNav: { key: string; href: string; panel?: Panel }[] = [
    ...(audience === "business"
      ? [{ key: "sectors", href: `/${audience}/sectors`, panel: "sectors" as const }]
      : []),
    audience === "personal"
      ? { key: "personalInsurances", href: "/personal/insurances", panel: "personal" as const }
      : { key: "insurances", href: `/${audience}/insurances` },
    { key: "tools", href: `/${audience}/tools` },
    // Contact is the pill on the right and Schadeaangifte a plain link here
    // (meeting 2026-10-19: "the contact button is the main one").
    { key: "claim", href: "/claim" },
  ];

  const utilityNav = [
    { key: "about", href: "/about" },
    { key: "jobs", href: "/jobs" },
    { key: "news", href: "/news" },
  ];

  // Panel contents: Sectoren shows the sectors grid; Persoonlijke verzekeringen
  // shows the personal insurance categories.
  const sectorItems = SECTORS.map((s) => ({
    href: `/business/sectors/${s.slug}`,
    label: tSectors(s.key),
  }));
  const personalItems = PERSONAL_INSURANCES.map((c) => ({
    href: `/personal/insurances/${c.slug}`,
    label: tInsurances(`${c.key}.label`),
  }));
  const panelItems = openPanel === "personal" ? personalItems : sectorItems;

  // The mobile drawer's "Alle verzekeringen" expander is the business list on
  // both audiences; Wonen & Leven puts "Persoonlijke verzekeringen" above it,
  // in the slot Sectoren takes on business. Mobile only — the desktop nav is unchanged.
  // Business pages only exist under /business, so those links stay there.
  const insuranceItems = BUSINESS_INSURANCES.map((c) => ({
    href: `/business/insurances/${c.slug}`,
    label: tInsurances(`${c.key}.label`),
  }));

  return (
    // The frosted background lives on a ::before layer, not on the header itself:
    // `backdrop-filter` makes an element the containing block for its `fixed`
    // descendants, which would shrink the full-screen mobile drawer below to the
    // header's own height.
    <header
      className="sticky top-0 z-50 border-b border-brand-line before:absolute before:inset-0 before:-z-10 before:bg-white/95 before:backdrop-blur"
      onMouseLeave={close}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      {/* Spacing tightens between lg and xl: at 1024 the full desktop nav,
          with "Schadeaangifte" as a menu item since 2026-10-19, only just fits. */}
      <div className="flex items-end justify-between gap-3 px-4 pb-3 min-[400px]:gap-4 min-[400px]:px-6 lg:gap-4 xl:gap-6 xl:px-8">
        {/* Left: logo (its bar touches the top edge) + audience toggle.
            `self-stretch` + `self-start` keep the logo pinned to the top even
            though the taller right column sets the header's height. Below 400px
            the padding, gaps, logo and toggle text step down once more, so the
            bar fits a 320px phone without scrolling sideways (2026-12-01: it
            overflowed by 4px at 375 and 59px at 320). The menu drawer's own
            bar repeats these classes so nothing shifts when it opens. */}
        <div className="flex items-end gap-2.5 self-stretch min-[360px]:gap-3 min-[400px]:gap-4 sm:gap-8 lg:gap-5 xl:gap-8">
          <Link
            href="/"
            className="shrink-0 self-start"
            onMouseEnter={close}
            onFocus={close}
          >
            <Logo tone="navy" className="h-9 min-[360px]:h-10 min-[400px]:h-12 sm:h-16" />
          </Link>

          <nav
            className="flex items-center gap-2.5 pb-2.5 min-[360px]:gap-3 min-[400px]:gap-4 sm:gap-6"
            aria-label="Audience"
          >
            {AUDIENCES.map((option) => (
              <Link
                key={option}
                href={`/${option}`}
                onMouseEnter={close}
                onFocus={close}
                className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-normal text-brand-navy min-[360px]:text-[12px] min-[360px]:tracking-wide min-[400px]:text-[13px] sm:text-[15px] ${
                  option === audience
                    ? "underline decoration-2 underline-offset-[6px]"
                    : "hover:opacity-70"
                }`}
              >
                {t(option)}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: utility row (top) + main nav (below). The top padding is what
            makes this column the tallest, giving the utility links air above. */}
        <div className="flex flex-col items-end gap-2.5 pt-3">
          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Secondary"
            onMouseEnter={close}
          >
            {utilityNav.map((item) => {
              const isActive = isCurrent(pathname, item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-brand-navy ${
                    isActive
                      ? "underline decoration-2 underline-offset-[6px]"
                      : "hover:opacity-70"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <LocaleSwitcher />
          </nav>

          <div className="flex items-center gap-4 xl:gap-6">
            <nav
              className="hidden items-center gap-4 lg:flex xl:gap-6"
              aria-label="Primary"
            >
              {mainNav.map((item) => {
                const isActive = isCurrent(pathname, item.href);
                const className = `whitespace-nowrap text-[13px] font-bold uppercase tracking-wide text-brand-navy ${
                  isActive
                    ? "underline decoration-2 underline-offset-[6px]"
                    : "hover:opacity-70"
                }`;

                // Sectoren has no index page — it only opens the overlay panel
                // that lists the sectors. Render it as a disclosure button, not a
                // link, so it can't navigate to the non-existent /{audience}/sectors.
                if (item.key === "sectors") {
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-expanded={openPanel === "sectors"}
                      aria-controls="nav-overlay-panel"
                      onMouseEnter={() => setOpenPanel("sectors")}
                      onFocus={() => setOpenPanel("sectors")}
                      onClick={() =>
                        setOpenPanel((p) => (p === "sectors" ? null : "sectors"))
                      }
                      className={className}
                    >
                      {t(item.key)}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    aria-expanded={item.panel ? openPanel === item.panel : undefined}
                    aria-controls={item.panel ? "nav-overlay-panel" : undefined}
                    onMouseEnter={() => setOpenPanel(item.panel ?? null)}
                    onFocus={() => setOpenPanel(item.panel ?? null)}
                    className={className}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:block">
              <ButtonLink
                href="/contact"
                onMouseEnter={close}
                onFocus={close}
                className="whitespace-nowrap uppercase tracking-wide"
              >
                {t("contact")}
              </ButtonLink>
            </div>

            {/* Mobile hamburger — opens the full-screen drawer (which carries its
                own close button). Hidden once the desktop nav appears at lg. */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              className="-mr-1 inline-flex h-10 w-10 items-center justify-center text-brand-navy lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Light-blue overlay panel: floats over the page (does not push it down).
          Desktop only — below lg the mobile drawer handles navigation, so this
          stays hidden even if an audience link is focused on a touch device. */}
      {openPanel ? (
        <div
          id="nav-overlay-panel"
          className="absolute inset-x-0 top-full hidden border-b border-brand-line bg-brand-sky shadow-lg lg:block"
        >
          <Container className="grid grid-cols-2 gap-x-8 gap-y-3 py-6 sm:grid-cols-3 lg:grid-cols-4">
            {panelItems.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                onClick={close}
                className="group flex items-center gap-2 text-[15px] text-brand-navy"
              >
                <svg
                  viewBox="0 0 12 12"
                  className="h-3 w-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 2.5 8 6l-3.5 3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="group-hover:underline">{it.label}</span>
              </Link>
            ))}
          </Container>
        </div>
      ) : null}

      {/* Full-screen mobile drawer (below lg): a white top bar mirroring the
          header — logo + audience toggle + close — over a navy menu panel, per
          the "Navigatie mobile" frame. Covers the sticky header while open. */}
      {mobileOpen ? (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 flex flex-col bg-brand-navy lg:hidden"
        >
          {/* A copy of the header bar (same logo size, alignment and padding),
              so nothing shifts when the drawer opens over it. */}
          <div className="flex items-end justify-between gap-3 border-b border-brand-line bg-white px-4 pb-3 min-[400px]:gap-4 min-[400px]:px-6">
            <div className="flex items-end gap-2.5 self-stretch min-[360px]:gap-3 min-[400px]:gap-4 sm:gap-8">
              <Link href="/" onClick={closeMobile} className="shrink-0 self-start">
                <Logo tone="navy" className="h-9 min-[360px]:h-10 min-[400px]:h-12 sm:h-16" />
              </Link>
              <nav className="flex items-center gap-2.5 pb-2.5 min-[360px]:gap-3 min-[400px]:gap-4 sm:gap-6" aria-label="Audience">
                {AUDIENCES.map((option) => (
                  <Link
                    key={option}
                    href={`/${option}`}
                    onClick={closeMobile}
                    className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-normal text-brand-navy min-[360px]:text-[12px] min-[360px]:tracking-wide min-[400px]:text-[13px] sm:text-[15px] ${
                      option === audience
                        ? "underline decoration-2 underline-offset-[6px]"
                        : "hover:opacity-70"
                    }`}
                  >
                    {t(option)}
                  </Link>
                ))}
              </nav>
            </div>
            <button
              type="button"
              onClick={closeMobile}
              aria-label={t("closeMenu")}
              // mt-3 = the header column's pt-3, so the bar is as tall as the header.
              className="-mr-1 mt-3 inline-flex h-10 w-10 items-center justify-center text-brand-navy"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav
            className="flex-1 overflow-y-auto px-6 py-4 text-white"
            aria-label="Mobile"
          >
            {audience === "business" ? (
              <MobileExpandable
                label={t("sectors")}
                open={mobileSubmenu === "sectors"}
                onToggle={() =>
                  setMobileSubmenu((s) => (s === "sectors" ? null : "sectors"))
                }
                items={sectorItems}
                onNavigate={closeMobile}
              />
            ) : null}

            {audience === "personal" ? (
              <MobileExpandable
                label={t("personalInsurances")}
                open={mobileSubmenu === "personalInsurances"}
                onToggle={() =>
                  setMobileSubmenu((s) =>
                    s === "personalInsurances" ? null : "personalInsurances",
                  )
                }
                items={personalItems}
                onNavigate={closeMobile}
              />
            ) : null}

            <MobileExpandable
              label={t("insurances")}
              open={mobileSubmenu === "insurances"}
              onToggle={() =>
                setMobileSubmenu((s) =>
                  s === "insurances" ? null : "insurances",
                )
              }
              items={insuranceItems}
              onNavigate={closeMobile}
            />

            <Link
              href={`/${audience}/tools`}
              onClick={closeMobile}
              className="block border-b border-white/15 py-4 text-lg font-semibold uppercase tracking-wide"
            >
              {t("tools")}
            </Link>

            <div className="flex items-center justify-between gap-3 border-b border-white/15 py-4">
              <Link
                href="/claim"
                onClick={closeMobile}
                className="text-lg font-semibold uppercase tracking-wide"
              >
                {t("claim")}
              </Link>
              <ButtonLink
                href="/contact"
                variant="light"
                onClick={closeMobile}
                className="whitespace-nowrap"
              >
                {t("contact")}
              </ButtonLink>
            </div>

            <div className="mt-6 flex flex-col">
              {utilityNav.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={closeMobile}
                  className="flex items-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-wider text-white/85 hover:text-white"
                >
                  {t(item.key)}
                  <svg
                    viewBox="0 0 12 12"
                    className="h-2.5 w-2.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 2.5 8 6l-3.5 3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <LocaleSwitcher tone="light" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/** One expandable primary row in the mobile drawer (Sectoren, Verzekeringen). */
function MobileExpandable({
  label,
  open,
  onToggle,
  items,
  onNavigate,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  items: { href: string; label: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-white/15">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 py-4 text-left"
      >
        <span className="text-lg font-semibold uppercase tracking-wide">
          {label}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={`h-5 w-5 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* grid-rows 0fr→1fr eases the sublist open to its natural height, the same
          motion the sector/jobs accordions use. */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col pb-3">
            {items.map((it) => (
              <li key={it.href}>
                <Link
                  href={it.href}
                  onClick={onNavigate}
                  className="block py-1.5 text-[15px] text-white/80 hover:text-white"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
