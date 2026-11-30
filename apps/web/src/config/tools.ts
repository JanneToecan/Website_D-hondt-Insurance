import type { Locale } from "@/i18n/routing";
import type { Audience } from "@/config/audiences";

/**
 * The digital tools shown on `/{locale}/{audience}/tools`, in wireframe order.
 *
 * Names are proper nouns, so they are *not* translated — only the descriptions
 * are, under the `Tools.items.<key>` namespace. Logos ship at different aspect
 * ratios (1.04–1.96); `ToolsGrid` normalizes them in a fixed box.
 */

export type DigitalTool = {
  /** Stable identifier + translation key. */
  key: string;
  /** Brand name as rendered in the card title. */
  name: string;
  /** Path under `public/`, plus the asset's intrinsic size (for next/image). */
  logo: { src: string; width: number; height: number };
  /**
   * Where "Meer info" goes. These leave the site, so `ToolsGrid` renders a
   * plain <a> rather than the locale-aware next-intl <Link>, which would
   * prefix them with `/{locale}`.
   */
  href: string;
  /** Which audiences' tools page lists it. Particulier shows only Mobiss and
   *  the Klantenzone (client feedback, 2026-10-15). */
  audiences: Audience[];
  /**
   * YouTube video ids, keyed by the locale the video is *spoken in*. Drives the
   * `ToolVideos` band under the grid.
   *
   * Deliberately **not** subject to the nl fallback that `i18n/request.ts`
   * applies to translations: a Spanish visitor should not be shown a Dutch
   * screencast. A locale with no entry here simply gets no video, and if no
   * tool has one for that locale the whole band is omitted.
   *
   * Add an id (plus a `Tools.videos.<key>` title) and the tool gains a video;
   * there is no separate list to keep in step.
   */
  videos?: Partial<Record<Locale, string>>;
};

export const DIGITAL_TOOLS: DigitalTool[] = [
  {
    key: "mobility",
    name: "Mobility",
    logo: { src: "/images/tools/logo-mobility.svg", width: 129, height: 66 },
    href: "https://mobility.dkpv.be",
    audiences: ["business"],
    videos: { nl: "o-_38ZeBoUE", fr: "gUUlYAk_HVY" },
  },
  {
    key: "mobiss",
    name: "Mobiss",
    logo: { src: "/images/tools/logo-mobiliss.svg", width: 102, height: 71 },
    href: "https://mobiss.be",
    audiences: ["business", "personal"],
    videos: { nl: "syH9Uw0KQDM", fr: "ne2URT6hD6Q", en: "wX2874kaITo" },
  },
  {
    key: "building",
    name: "Building",
    logo: { src: "/images/tools/logo-building-login.webp", width: 573, height: 335 },
    href: "https://building.dkpv.be",
    audiences: ["business"],
  },
  {
    key: "toecan",
    name: "Toecan",
    logo: { src: "/images/tools/logo-toecan-verticaal-rgb.svg", width: 879, height: 521 },
    href: "https://toecan.com",
    audiences: ["business"],
  },
  {
    key: "klantenzone",
    name: "Klantenzone",
    logo: { src: "/images/tools/logo-klantenzone.webp", width: 302, height: 289 },
    href: "https://mybroker.be",
    audiences: ["business", "personal"],
  },
];

/** The tools listed for one audience, in wireframe order. */
export function getTools(audience: Audience): DigitalTool[] {
  return DIGITAL_TOOLS.filter((tool) => tool.audiences.includes(audience));
}
