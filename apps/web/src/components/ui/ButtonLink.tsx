import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "outline" | "light";

/**
 * Every pill button on the site has the size of "Onze aanpak" (Janne,
 * 2026-11-30: all buttons the same, text and shape). `PILL` is that size and
 * type without colours, for the <button>s and links that aren't ButtonLinks;
 * they add their own colours next to it.
 */

// `whitespace-nowrap`: a pill label is a few words and must stay on one line — a
// wrapped label ("MEER" over "INFO") breaks the pill's shape, worst on the
// fixed-height `text` size.
// Desktop: Poppins 500 at 12px, per Janne's Figma values (2026-10-16).
export const PILL =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-colors lg:text-xs lg:font-medium";

const variants: Record<Variant, string> = {
  primary: "bg-brand-navy text-white hover:bg-brand-blue",
  outline:
    // A ring, not a border, so the outline doesn't add to the pill's height.
    "ring-1 ring-inset ring-brand-navy/30 text-brand-navy hover:bg-brand-navy hover:text-white",
  light: "bg-white text-brand-navy hover:bg-brand-sky",
};

/** Locale-aware pill button (renders a next-intl <Link>). */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: { variant?: Variant } & ComponentProps<typeof Link>) {
  return (
    <Link
      className={`${PILL} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

/**
 * The same pill for an off-site URL: a plain <a> that opens in a new tab, since
 * the locale-aware <Link> has no business rewriting someone else's address.
 */
export function ExternalButtonLink({
  variant = "primary",
  className = "",
  ...props
}: { variant?: Variant } & ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${PILL} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
