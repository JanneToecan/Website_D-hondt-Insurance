import { imageMasks as masks, type Mask } from "@/components/ui/imageMasks";

/**
 * Placeholder for a photographic asset not yet delivered by the designer.
 * Renders a tinted brand block (with the wireframe's arch-mask options) so
 * layouts are complete; swapping in a real <Image> later is a localized change.
 */
export function ImagePlaceholder({
  label,
  mask = "rounded",
  className = "",
  tone = "sky",
}: {
  label?: string;
  mask?: Mask;
  className?: string;
  tone?: "sky" | "navy";
}) {
  const toneClass =
    tone === "navy"
      ? "bg-brand-navy text-white/70"
      : "bg-brand-sky-soft text-brand-navy/45";
  return (
    <div
      className={`flex items-center justify-center overflow-hidden ${toneClass} ${masks[mask]} ${className}`}
      role="img"
      aria-label={label ?? "Afbeelding volgt"}
    >
      {label ? (
        <span className="px-4 text-center text-xs font-medium uppercase tracking-widest">
          {label}
        </span>
      ) : null}
    </div>
  );
}
