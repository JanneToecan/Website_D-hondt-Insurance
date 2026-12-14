/**
 * Business sectors shown in the light-blue sub-nav bar under the header and
 * their own sector detail pages: /{locale}/business/sectors/{slug}.
 *
 * Keys + slugs are English / language-neutral; localized labels live in the
 * translation files under the `Sectors` namespace (`Sectors.<key>`).
 *
 * Order is row-major to match the wireframe's 4-column layout: the first four
 * items form the top row, the next four the second row, and so on.
 *
 * A sector's **detail page content** is split the same way every other page on
 * the site is (see news/jobs): the language-neutral *structure* — which blocks,
 * in what order, which photo, and which collapsible toggles — lives here; all
 * the Dutch *copy* lives under the `SectorDetail.<key>` translation namespace,
 * addressed by the keys below. A sector without `detail` has no page yet (its
 * URL 404s) — fill one in to light it up.
 */

/**
 * One image+text block on a sector page (the wireframe's alternating rows). The
 * photo sits on `imageSide`; the arch-mask corner is derived from that side.
 * `toggles` are the block's collapsible rows, in display order — their labels +
 * bodies live at `SectorDetail.<sector>.blocks.<block>.toggles.<toggle>`.
 */
export type SectorBlock = {
  key: string;
  /**
   * Optional: a sector can be fully written before the designer has delivered
   * its photos, and the block renders `ImagePlaceholder` until one lands.
   */
  image?: string;
  imageSide: "left" | "right";
  /**
   * Optional crop tweak for a wide photo in the near-square block box, as a
   * Tailwind object-position class. Lower x shows more of the photo's left side
   * (the subject slides right); e.g. `object-[35%_50%]`. Defaults to centred.
   */
  imagePosition?: string;
  toggles: string[];
  /**
   * Full translation path of a block whose copy this one reuses verbatim, e.g.
   * `SectorDetail.retail.blocks.operatingLiability`. The insurance pages are
   * built almost entirely from blocks the sectors already carry, so a wording
   * fix stays consistent everywhere. Defaults to this page's own block.
   */
  copy?: string;
};

export type SectorDetail = {
  /** Full-bleed hero photo behind the pill title. Optional, as above. */
  heroImage?: string;
  blocks: SectorBlock[];
  /**
   * The 2026-10-15 overview (Figma `1341:8900`, cached as
   * docs/assets/figma/sector-logistics-1341-8900.png): after the intro, the
   * blocks become numbered cards linking to each insurance's own page
   * (`config/productDetails.ts`), followed by the full business insurance grid.
   * Without it the sector keeps the alternating photo/text blocks.
   */
  productCards?: boolean;
};

/**
 * A sector page as proposed on 2026-11-28: hero, intro, "de uitdagingen in uw
 * sector", the business insurances that fit (cards to their own pages) and the
 * sector's dedicated contact. Copy under `SectorProfile.<key>`.
 */
export type SectorProfile = {
  heroImage: string;
  /** Optional crop tweak for the full-width hero, as a Tailwind object-position class. */
  heroImagePosition?: string;
  /** Keys under `SectorProfile.<sector>.challenges`, in display order. */
  challenges: string[];
  /** `BUSINESS_INSURANCES` keys, in display order. */
  insurances: string[];
  /**
   * The sector's dedicated contact. Until the client names one, the page
   * shows the office's general number instead.
   */
  contact?: { name: string; role?: string; phone: string; image?: string };
};

export type Sector = {
  key: string;
  slug: string;
  profile?: SectorProfile;
  detail?: SectorDetail;
  /**
   * A "base" page: no wireframe yet, so the sector renders the shared stub
   * skeleton (hero title + lorem intro + the alternating blue/white bands with
   * placeholder images) instead of 404-ing. Ignored once `detail` is present.
   * Remove the flag and add a `detail` + `SectorDetail.<key>` block to light the
   * sector up for real.
   */
  stub?: boolean;
};


const CONSTRUCTION = "/images/sectors/construction";
const LOGISTICS = "/images/sectors/logistics";
const MARINE = "/images/sectors/marine";
const IT = "/images/sectors/it";
const MEDIA = "/images/sectors/media-events";
const HOSPITALITY = "/images/sectors/hospitality";
const FOOD = "/images/sectors/food-beverage";
const FINANCIAL = "/images/sectors/financial";

/**
 * The sectors since 2026-11-30: the nine proposed in the client's text
 * document of 2026-11-28, each a `profile` page (challenges, the insurances
 * that fit, the dedicated contact). They replace the 16 earlier sectors; those
 * configs are in git history, and their copy under `SectorDetail` stays because
 * the insurance pages still share it (`SectorBlock.copy`).
 */
export const SECTORS: Sector[] = [
  {
    key: "transportLogistics",
    slug: "transport-logistics",
    profile: {
      heroImage: `${LOGISTICS}/worker-walking-truck-dock.webp`,
      challenges: ["cargoClaims", "fleetCosts", "standstill"],
      insurances: ["transport", "vehicles", "liability", "goods", "workAccidents"],
    },
  },
  {
    key: "construction",
    slug: "construction",
    profile: {
      heroImage: `${CONSTRUCTION}/workers-scaffolding-building-facade.webp`,
      heroImagePosition: "object-[50%_40%]",
      challenges: ["siteDamage", "tenYear", "crews"],
      insurances: ["construction", "liability", "workAccidents", "vehicles", "goods"],
    },
  },
  {
    key: "productionFood",
    slug: "production-food",
    profile: {
      heroImage: `${FOOD}/worker-between-fermentation-tanks.webp`,
      challenges: ["breakdown", "productLiability", "fire"],
      insurances: ["goods", "liability", "transport", "workAccidents", "digitalRisks"],
    },
  },
  {
    key: "tradeRetailHospitality",
    slug: "trade-retail-hospitality",
    profile: {
      heroImage: `${HOSPITALITY}/busy-cafe-interior.webp`,
      challenges: ["visitors", "theft", "closure"],
      insurances: ["liability", "goods", "workAccidents", "digitalRisks", "businessLegalAid"],
    },
  },
  {
    key: "professionsIt",
    slug: "professions-it",
    profile: {
      heroImage: `${IT}/developer-coding-dual-monitors.webp`,
      challenges: ["professionalError", "cyber", "contracts"],
      insurances: ["liability", "digitalRisks", "goods", "businessLegalAid", "bicycle"],
    },
  },
  {
    key: "passengerTransport",
    slug: "passenger-transport",
    profile: {
      heroImage: "/images/sectors/passenger-transport/passenger-transport-bus-motion.webp",
      challenges: ["passengers", "vehicleDamage", "claimHistory"],
      insurances: ["vehicles", "liability", "workAccidents", "goods"],
    },
  },
  {
    key: "maritime",
    slug: "maritime",
    profile: {
      heroImage: `${MARINE}/sport-fishing-boat-ocean.webp`,
      challenges: ["hull", "cargo", "portLiability"],
      insurances: ["marine", "transport", "liability", "workAccidents"],
    },
  },
  {
    key: "sportEvents",
    slug: "sport-events",
    profile: {
      heroImage: `${MEDIA}/photographer-outdoor-festival.webp`,
      challenges: ["cancellation", "visitorAccidents", "athleteIncome"],
      insurances: ["events", "sport", "liability", "workAccidents"],
    },
  },
  {
    key: "executivesHoldings",
    slug: "executives-holdings",
    profile: {
      heroImage: `${FINANCIAL}/glass-office-tower-facade.webp`,
      challenges: ["directorsLiability", "disputes", "groupOverview"],
      insurances: ["liability", "businessLegalAid", "goods", "vehicles", "digitalRisks"],
    },
  },
];

export function getSectorBySlug(slug: string): Sector | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
