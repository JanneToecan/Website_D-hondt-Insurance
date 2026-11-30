import Image from "next/image";
import { imageMasks, type Mask } from "@/components/ui/imageMasks";

/**
 * A photographic asset with the wireframe's arch-mask options. Wraps next/image
 * in `fill` mode, so the parent's sizing classes (aspect ratio / min-height /
 * inset) control the box and the image covers it.
 */
export function Photo({
  src,
  alt,
  mask = "rounded",
  className = "",
  imgClassName = "",
  sizes = "100vw",
  quality,
  priority = false,
  unoptimized = false,
}: {
  src: string;
  alt: string;
  mask?: Mask;
  className?: string;
  /** Extra classes on the <Image>, e.g. `object-right` to shift the crop. */
  imgClassName?: string;
  sizes?: string;
  /**
   * next/image re-encodes at 75 by default, which shows on a large, detailed
   * photo. Must be one of `images.qualities` in next.config.ts.
   */
  quality?: 75 | 90;
  priority?: boolean;
  /**
   * Serves the file as-is: no resizing or re-encoding. For an already
   * optimised WebP that is shown far wider than its box (a panorama in a tall
   * column), where every resized variant would be a step down.
   */
  unoptimized?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${imageMasks[mask]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        className={`object-cover ${imgClassName}`}
        priority={priority}
        unoptimized={unoptimized}
      />
    </div>
  );
}
