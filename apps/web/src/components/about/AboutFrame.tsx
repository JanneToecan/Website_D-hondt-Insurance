import type { ReactNode } from "react";

/**
 * The page frame of "Over ons" (2026-12-02): the site's own centred frame
 * (max-w-7xl, like <Container> and the footer), so on wide screens the page
 * keeps the same margins as every other page instead of hugging the left
 * edge. On a phone it keeps 1.5rem, like the hero card. Every section of the
 * page, the intro continuation included, sits in this one frame, so they all
 * share one left and one right edge.
 */
export const ABOUT_FRAME = "mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12";

export function AboutFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${ABOUT_FRAME} ${className}`}>{children}</div>;
}
