/**
 * Shared corner-mask styles for photos/placeholders (the wireframe arch motif).
 * Only the single arch corner is rounded — every other corner stays square,
 * exactly as drawn in the wireframes. Radius is a percentage so the arch scales
 * with the image box.
 */
export type Mask =
  | "none"
  | "rounded"
  | "dome"
  | "arch-tr"
  | "arch-tl"
  | "arch-br"
  | "arch-bl";

export const imageMasks: Record<Mask, string> = {
  none: "",
  rounded: "rounded-2xl",
  // Oversized top radii get scaled down by the browser until they just meet,
  // giving a true semicircle of radius width/2. Needs height >= width/2.
  dome: "rounded-t-full",
  "arch-tr": "rounded-tr-[40%]",
  "arch-tl": "rounded-tl-[40%]",
  "arch-br": "rounded-br-[40%]",
  "arch-bl": "rounded-bl-[40%]",
};
