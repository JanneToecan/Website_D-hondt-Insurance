import type { ReactNode } from "react";

/**
 * The page frame of "Over ons" (2026-12-01). Every section starts on the same
 * left edge as the hero card's text: 1.5rem on a phone, 2.5rem from sm, 5rem
 * from lg, the hero card's own padding. The content is held to 80rem but not
 * centred, so on very wide screens it stays on that edge instead of drifting
 * away from the hero.
 *
 * The site-wide <Container> is centred at max-w-7xl with 2.5-3rem padding;
 * on this page that gave a second left edge next to the hero's.
 */
export function AboutFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full px-6 sm:px-10 lg:px-20 ${className}`}>
      <div className="max-w-[80rem]">{children}</div>
    </div>
  );
}
