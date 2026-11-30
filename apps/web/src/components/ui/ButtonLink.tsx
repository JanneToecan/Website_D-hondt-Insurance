import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "outline" | "light";

// `whitespace-nowrap`: a pill label is a few words and must stay on one line — a
// wrapped label ("MEER" over "INFO") breaks the pill's shape, worst on the
// fixed-height `text` size.
// Desktop: Poppins 500 at 12px, per Janne's Figma values (2026-10-16).
const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full px-5 text-sm font-semibold uppercase tracking-wide transition-colors lg:text-xs lg:font-medium";

type Size = "md" | "text";

const sizes: Record<Size, string> = {
  md: "py-2.5",
  /**
   * No vertical padding: the pill takes its height from the caller, for buttons
   * that must match the height of adjacent text (e.g. a section title).
   */
  text: "py-0",
};

const variants: Record<Variant, string> = {
  primary: "bg-brand-navy text-white hover:bg-brand-blue",
  outline:
    "border border-brand-navy/30 text-brand-navy hover:bg-brand-navy hover:text-white",
  light: "bg-white text-brand-navy hover:bg-brand-sky",
};

/** Locale-aware pill button (renders a next-intl <Link>). */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: { variant?: Variant; size?: Size } & ComponentProps<typeof Link>) {
  return (
    <Link
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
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
  size = "md",
  className = "",
  ...props
}: { variant?: Variant; size?: Size } & ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
