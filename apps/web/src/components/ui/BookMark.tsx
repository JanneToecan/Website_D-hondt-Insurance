/**
 * The two-page book glyph that precedes section headings across the site.
 * Traced from the designer's export; uses currentColor so it works in navy
 * (light backgrounds) and white (dark banners) alike.
 */
export function BookMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 26 18"
      aria-hidden="true"
      className={`h-[0.8em] w-auto shrink-0 ${className}`}
      fill="currentColor"
    >
      <path d="M5.43652 0C9.89521 0 12.2734 3.92643 12.2734 8.65918C12.2734 8.81274 12.2702 8.96544 12.2656 9.11719H12.2734V17.3174H0V0H5.43652Z" />
      <path d="M18.4365 0C22.8952 0 25.2734 3.92642 25.2734 8.65918C25.2734 8.81274 25.2702 8.96543 25.2656 9.11719H25.2734V17.3174H13V0H18.4365Z" />
    </svg>
  );
}
