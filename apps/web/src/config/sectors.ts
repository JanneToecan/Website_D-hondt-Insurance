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

export type Sector = {
  key: string;
  slug: string;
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
const PRODUCTION = "/images/sectors/production";
const MARINE = "/images/sectors/marine";
const IT = "/images/sectors/it";
const ENVIRONMENT = "/images/sectors/environment";
const MEDIA = "/images/sectors/media-events";
const HOSPITALITY = "/images/sectors/hospitality";
const RETAIL = "/images/sectors/retail";
const FOOD = "/images/sectors/food-beverage";
const ENERGY = "/images/sectors/energy";
const FINANCIAL = "/images/sectors/financial";
const REAL_ESTATE = "/images/sectors/real-estate";
const SERVICES = "/images/sectors/services";
const SELF_EMPLOYED = "/images/sectors/self-employed";
const NON_PROFIT = "/images/sectors/non-profit";

export const SECTORS: Sector[] = [
  // Built from Janne's 2026-09-17 Figma frame `1185:2228`
  // (docs/assets/figma/sector-services-1185-2228.png);
  // photos delivered 2026-09-17, pairings read off that frame. Cards reuse copy
  // verbatim from the sectors that already carry them.
  {
    key: "services",
    slug: "services",
    detail: {
      heroImage: `${SERVICES}/roofer-cleaning-tiled-roof.webp`,
      blocks: [
        {
          key: "professionalLiability",
          image: `${SERVICES}/advisor-smiling-desk-paperwork.webp`,
          imageSide: "right",
          toggles: ["professionsCover", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${SERVICES}/cleaner-wiping-table.webp`,
          imagePosition: "object-[35%_50%]",
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "cyber",
          image: `${SERVICES}/client-clasped-hands-consultation.webp`,
          imagePosition: "object-[60%_50%]",
          imageSide: "right",
          toggles: ["assistanceProtection", "whatCovered"],
        },
        {
          key: "workplaceAccidents",
          image: `${SERVICES}/mechanic-changing-car-wheel.webp`,
          imagePosition: "object-[25%_50%]",
          imageSide: "left",
          toggles: ["peaceOfMind", "whatCovered", "extensions"],
        },
      ],
    },
  },
  {
    key: "waste",
    slug: "waste-recycling",
    // Only 2 environment photos are staged; the wireframe fills the other blocks
    // with photos from construction/logistics, so we reuse those here too. Swap
    // for dedicated environment shots once the designer delivers them.
    detail: {
      heroImage: `${ENVIRONMENT}/recycling-facility-yard.webp`,
      blocks: [
        {
          key: "environmentalLiability",
          image: `${ENVIRONMENT}/oil-spill-industrial-yard.webp`,
          imageSide: "right",
          toggles: ["againstClaims", "whatCovered"],
        },
        {
          key: "businessDamage",
          image: `${CONSTRUCTION}/architect-couple-house-tablet.webp`,
          imageSide: "left",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
        {
          key: "machineBreakdown",
          image: `${CONSTRUCTION}/rainy-construction-site-cranes.webp`,
          imageSide: "right",
          toggles: ["protectMachinePark", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${LOGISTICS}/stressed-worker-laptop-workshop.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "directorsLiability",
          image: `${LOGISTICS}/worker-clipboard-delivery-van.webp`,
          imageSide: "right",
          toggles: ["personalAssets", "whatCovered"],
        },
      ],
    },
  },
  {
    key: "media",
    slug: "media-entertainment",
    detail: {
      heroImage: `${MEDIA}/photographer-outdoor-festival.webp`,
      blocks: [
        {
          key: "event",
          image: `${MEDIA}/dancers-outdoor-performance.webp`,
          imageSide: "right",
          toggles: ["financialConsequences", "whatCovered"],
        },
        {
          key: "cancellation",
          image: `${MEDIA}/wet-folding-chairs-lawn.webp`,
          imageSide: "left",
          toggles: ["cancelWithoutWorries", "whatCovered"],
        },
        {
          key: "organiserLiability",
          image: `${MEDIA}/youth-sports-team-huddle.webp`,
          imageSide: "right",
          toggles: ["helpingHands", "whatCovered"],
        },
        {
          key: "electronics",
          image: `${MEDIA}/hands-holding-video-camera.webp`,
          imageSide: "left",
          toggles: ["electronicsSecured", "whatCovered", "additionalCover"],
        },
      ],
    },
  },
  {
    key: "it",
    slug: "it",
    detail: {
      heroImage: `${IT}/developer-coding-dual-monitors.webp`,
      blocks: [
        {
          key: "cyber",
          image: `${IT}/business-team-laptop-meeting.webp`,
          imageSide: "right",
          toggles: ["assistanceProtection", "whatCovered"],
        },
        {
          key: "electronics",
          image: `${IT}/male-hands-holding-professional-camera-looks-photos-sitting-cafe-with-laptop-8353-6240-aspect-ratio-590-480.avif`,
          imageSide: "left",
          toggles: [
            "machinesSecured",
            "whatCovered",
            "additionalCover",
            "policyExtensions",
          ],
        },
        {
          key: "fire",
          image: `${IT}/damaged-network-cable-server-rack.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
      ],
    },
  },

  {
    key: "construction",
    slug: "construction",
    detail: {
      productCards: true,
      heroImage: `${CONSTRUCTION}/workers-scaffolding-building-facade.webp`,
      blocks: [
        {
          key: "abr",
          image: `${CONSTRUCTION}/worker-drilling-wooden-plank.webp`,
          imageSide: "right",
          toggles: ["peaceOfMind", "whatCovered"],
        },
        {
          key: "tenYearLiability",
          image: `${CONSTRUCTION}/architect-couple-house-tablet.webp`,
          imageSide: "left",
          toggles: ["seriousDefects", "coveredProjects"],
        },
        {
          key: "fire",
          image: `${CONSTRUCTION}/rainy-construction-site-cranes.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
        {
          key: "machineBreakdown",
          image: `${CONSTRUCTION}/excavator-construction-site.webp`,
          imageSide: "left",
          toggles: ["peaceOfMind", "whatCovered", "extensions"],
        },
      ],
    },
  },
  // Built from Janne's 2026-08-27 Figma frame `1164:1001`
  // (docs/assets/figma/sector-financial-1164-1001.png); photos delivered
  // 2026-08-27. Pairings are the designer's, read off that frame.
  {
    key: "financial",
    slug: "financial",
    detail: {
      heroImage: `${FINANCIAL}/glass-office-tower-facade.webp`,
      blocks: [
        {
          key: "professionalLiability",
          image: `${FINANCIAL}/advisor-meeting-couple.webp`,
          imageSide: "right",
          toggles: ["professionsCover", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${FINANCIAL}/team-reviewing-financial-charts.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "directorsLiability",
          image: `${FINANCIAL}/coin-stacks-market-graph.webp`,
          imageSide: "right",
          toggles: ["personalAssets", "whatCovered"],
        },
        {
          key: "cyber",
          image: `${FINANCIAL}/secure-login-padlock-laptop.webp`,
          imageSide: "left",
          toggles: ["assistanceProtection", "whatCovered"],
        },
      ],
    },
  },
  // Built from Janne's 2026-09-17 Figma frame `1185:1934`
  // (docs/assets/figma/sector-non-profit-1185-1934.png);
  // photos delivered 2026-09-17, pairings read off that frame. Cards reuse copy
  // verbatim from the sectors that already carry them.
  {
    key: "nonprofit",
    slug: "non-profit",
    detail: {
      // Replaced 2026-09-28 by the dedicated header Janne delivered
      // ("Headerafbeelding_Sector_Non-profit").
      heroImage: `${NON_PROFIT}/volunteers-embracing-riverside.webp`,
      blocks: [
        {
          key: "organiserLiability",
          image: `${NON_PROFIT}/volunteer-food-donation-box.webp`,
          imagePosition: "object-[30%_50%]",
          imageSide: "right",
          toggles: ["helpingHands", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${NON_PROFIT}/volunteers-beach-cleanup.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "objectiveLiability",
          image: `${NON_PROFIT}/youth-football-match.webp`,
          imageSide: "right",
          toggles: ["fireExplosionCover", "whatCovered"],
        },
      ],
    },
  },
  // Built from Janne's 2026-08-27 Figma frame `1170:1292`
  // (docs/assets/figma/sector-real-estate-1170-1292.png); photos delivered
  // 2026-08-27. `fire` carries the generic wording, not the frame's
  // construction copy — see the note on `food` below.
  {
    key: "realEstate",
    slug: "real-estate",
    detail: {
      heroImage: `${REAL_ESTATE}/empty-apartment-viewing.webp`,
      blocks: [
        {
          key: "fire",
          // The only portrait photo in any sector folder; the frame puts it here.
          image: `${REAL_ESTATE}/apartment-block-facade-birds.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
        // Order per Louis (2026-10-07): fire → ABR → ten-year → liability.
        {
          key: "abr",
          image: `${REAL_ESTATE}/site-visit-construction-hard-hats.webp`,
          imageSide: "left",
          toggles: ["peaceOfMind", "whatCovered"],
        },
        {
          key: "tenYearLiability",
          image: `${REAL_ESTATE}/architect-compass-blueprints.webp`,
          imageSide: "right",
          toggles: ["seriousDefects", "coveredProjects"],
        },
        {
          key: "operatingLiability",
          image: `${REAL_ESTATE}/agent-showing-couple-property.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
      ],
    },
  },

  // Built from Janne's 2026-08-25 Figma frame `1111:816`
  // (docs/assets/figma/sector-hospitality-1111-816.png); photos delivered
  // 2026-08-26.
  {
    key: "hospitality",
    slug: "hospitality",
    detail: {
      heroImage: `${HOSPITALITY}/busy-cafe-interior.webp`,
      // Photo-to-block pairings confirmed by the designer on 2026-08-26 — they
      // are a deliberate choice, not inferred from the copy. Do not "correct"
      // them to whatever the block title suggests.
      blocks: [
        {
          key: "fire",
          image: `${HOSPITALITY}/staff-tablet-cafe-counter.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${HOSPITALITY}/chef-plating-steak-dish.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "businessDamage",
          // The "CLOSED" sign, for the block about a tijdelijke sluiting.
          image: `${HOSPITALITY}/closed-sign-restaurant-window.webp`,
          imageSide: "right",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
        {
          key: "workplaceAccidents",
          image: `${HOSPITALITY}/owner-tablet-restaurant-entrance.webp`,
          imageSide: "left",
          toggles: ["peaceOfMind", "whatCovered", "extensions"],
        },
      ],
    },
  },
  {
    key: "logistics",
    slug: "logistics",
    detail: {
      productCards: true,
      heroImage: `${LOGISTICS}/worker-walking-truck-dock.webp`,
      blocks: [
        {
          key: "cmr",
          image: `${LOGISTICS}/truck-winter-highway.webp`,
          imageSide: "right",
          toggles: ["anyTransport", "whatCovered", "extraCover"],
        },
        {
          key: "tca",
          image: `${LOGISTICS}/attaching-trailer-tow-hitch.webp`,
          imageSide: "left",
          toggles: ["rentedContainers", "whatCovered"],
        },
        {
          key: "lpp",
          image: `${LOGISTICS}/driver-blue-truck-shirt-cell-brought-goods-min-scaled-aspect-ratio-590-480-scaled.webp`,
          imageSide: "right",
          toggles: ["completeSolution", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${LOGISTICS}/stressed-worker-laptop-workshop.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "professionalLiability",
          image: `${LOGISTICS}/worker-clipboard-delivery-van.webp`,
          imageSide: "right",
          toggles: ["professionsCover", "whatCovered"],
        },
        {
          key: "fire",
          image: `${LOGISTICS}/warehouse-team-meeting.webp`,
          imageSide: "left",
          toggles: ["materialDamage", "whatCovered"],
        },
      ],
    },
  },
  {
    key: "production",
    slug: "production",
    detail: {
      productCards: true,
      heroImage: `${PRODUCTION}/lumber-warehouse-workers.webp`,
      blocks: [
        {
          key: "businessDamage",
          image: `${PRODUCTION}/workers-cardboard-factory-machine.webp`,
          imageSide: "right",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
        {
          key: "machineBreakdown",
          image: `${PRODUCTION}/worker-inspecting-printed-sheets.webp`,
          imageSide: "left",
          toggles: ["protectMachinePark", "whatCovered", "policyExtensions"],
        },
        {
          key: "recall",
          image: `${PRODUCTION}/businessman-declining-sales-chart.webp`,
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
      ],
    },
  },
  // Built from Janne's Figma frame `1116:1129`
  // (docs/assets/figma/sector-food-beverage-1116-1129.png); photos delivered
  // 2026-08-26. The frame's intro still names the media & entertainment sector
  // and its `fire` block pastes construction's "gebouwen in opbouw" copy, so
  // both use the generic wording instead — the same call made for horeca and
  // retail on 2026-08-25. Everything else is the frame verbatim.
  {
    key: "food",
    slug: "food-beverage",
    detail: {
      heroImage: `${FOOD}/worker-between-fermentation-tanks.webp`,
      blocks: [
        {
          key: "recall",
          image: `${FOOD}/technician-brewing-tanks.webp`,
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
        {
          key: "machineBreakdown",
          image: `${FOOD}/forklift-beer-kegs-warehouse.webp`,
          imageSide: "left",
          toggles: ["protectMachinePark", "whatCovered", "policyExtensions"],
        },
        {
          key: "businessDamage",
          image: `${FOOD}/bottling-line-conveyor.webp`,
          imageSide: "right",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
        {
          key: "operatingLiability",
          image: `${FOOD}/silos-tanker-truck.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "fire",
          image: `${FOOD}/beverage-production-hall-pallets.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
      ],
    },
  },

  // Built from Janne's 2026-08-27 Figma frame `1121:1577`
  // (docs/assets/figma/sector-energy-1121-1577.png); photos delivered
  // 2026-08-26. That frame was cached as "marine" on 2026-08-25 while it was
  // still a half-rewritten copy of marine — see docs/asset-manifest.md.
  {
    key: "energy",
    slug: "energy",
    detail: {
      heroImage: `${ENERGY}/offshore-wind-farm-sea.webp`,
      blocks: [
        {
          key: "environmentalLiability",
          image: `${ENERGY}/power-plant-cooling-towers-river.webp`,
          imageSide: "right",
          toggles: ["againstClaims", "whatCovered"],
        },
        {
          key: "machineBreakdown",
          image: `${ENERGY}/installers-solar-panels-wind-farm.webp`,
          imageSide: "left",
          toggles: ["protectMachinePark", "whatCovered", "policyExtensions"],
        },
        {
          key: "businessDamage",
          image: `${ENERGY}/gas-storage-spheres-plant.webp`,
          imageSide: "right",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
      ],
    },
  },
  {
    key: "marine",
    slug: "marine",
    detail: {
      heroImage: `${MARINE}/sport-fishing-boat-ocean.webp`,
      blocks: [
        {
          key: "inlandShipping",
          image: `${MARINE}/ropes-tied-metal-bollard-min-scaled-aspect-ratio-590-480-scaled.webp`,
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
        {
          key: "cargo",
          image: `${MARINE}/cargo-ship-containers-deck.webp`,
          imageSide: "left",
          toggles: ["possibleCover", "specificExtensions", "whatCovered"],
        },
        {
          key: "otherMaritime",
          image: `${MARINE}/port-workers-container-crane.webp`,
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
      ],
    },
  },
  // Built from Janne's 2026-08-25 Figma frame `1114:863`
  // (docs/assets/figma/sector-retail-1114-863.png); photos delivered 2026-08-26.
  {
    key: "retail",
    slug: "retail",
    detail: {
      heroImage: `${RETAIL}/family-trolley-supermarket.webp`,
      // Pairings confirmed by the designer on 2026-08-26 — see the note on
      // `hospitality` above.
      blocks: [
        {
          key: "fire",
          image: `${RETAIL}/staff-stockroom-inventory-tablet.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${RETAIL}/shopper-bags-shopping-centre.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "objectiveLiability",
          image: `${RETAIL}/customer-basket-supermarket-aisle.webp`,
          imageSide: "right",
          toggles: ["fireExplosionCover", "whatCovered"],
        },
        {
          key: "cyber",
          image: `${RETAIL}/assistant-stocking-shelves.webp`,
          imageSide: "left",
          toggles: ["assistanceProtection", "whatCovered"],
        },
      ],
    },
  },
  // Built from Janne's 2026-09-17 Figma frame `1185:1617`
  // (docs/assets/figma/sector-self-employed-1185-1617.png);
  // photos delivered 2026-09-17, pairings read off that frame. Cards reuse copy
  // verbatim from the sectors that already carry them.
  {
    key: "selfEmployed",
    slug: "self-employed",
    detail: {
      heroImage: `${SELF_EMPLOYED}/photographer-studio-shoot.webp`,
      blocks: [
        {
          key: "professionalLiability",
          image: `${SELF_EMPLOYED}/hands-sketching-plans.webp`,
          imagePosition: "object-[35%_50%]",
          imageSide: "right",
          toggles: ["professionsCover", "whatCovered"],
        },
        {
          key: "operatingLiability",
          image: `${SELF_EMPLOYED}/ceramicist-pottery-studio.webp`,
          imageSide: "left",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "cyber",
          image: `${SELF_EMPLOYED}/man-working-laptop-home.webp`,
          imageSide: "right",
          toggles: ["assistanceProtection", "whatCovered"],
        },
        {
          key: "workplaceAccidents",
          image: `${SELF_EMPLOYED}/barista-iced-coffee-counter.webp`,
          imagePosition: "object-[65%_50%]",
          imageSide: "left",
          toggles: ["peaceOfMind", "whatCovered", "extensions"],
        },
      ],
    },
  },
];

/** Look up a sector by its URL slug. */
export function getSectorBySlug(slug: string): Sector | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
