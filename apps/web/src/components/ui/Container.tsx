import type { ReactNode } from "react";

/** Centered page container with the site's standard horizontal padding + max width. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-10 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
