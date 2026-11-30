/**
 * Insurance categories shown in the "Onze verzekeringen" grids and (later)
 * their own detail pages.
 *
 * Per the repo convention, keys AND slugs are English / language-neutral; the
 * localized labels + teasers live in the translation files under the
 * `Insurances` namespace (label: `Insurances.<key>.label`,
 * teaser: `Insurances.<key>.teaser`). Per-language URL slugs can be layered on
 * later via next-intl `pathnames` if desired.
 */

import type { SectorBlock } from "@/config/sectors";

export type InsuranceCategory = {
  /** Stable identifier + translation key. */
  key: string;
  /** English URL slug: /{locale}/{audience}/insurances/{slug}. */
  slug: string;
};

/**
 * A business insurance's detail page: hero, intro, then one tab per block
 * (`components/insurances/InsuranceTabs.tsx`), each showing the block's title,
 * text, toggles and photo; `imageSide` is unused there. Page copy lives under
 * `InsuranceDetail.<key>`; a block's own copy lives under
 * `InsuranceDetail.<key>.blocks.<block>` unless it points `copy` at a sector's.
 */
export type BusinessInsuranceDetail = {
  heroImage: string;
  blocks: SectorBlock[];
};

export type BusinessInsurance = InsuranceCategory & {
  /** Without it, the category has no page yet and its URL 404s. */
  detail?: BusinessInsuranceDetail;
};

const INSURANCES = "/images/insurances";
const SECTOR_COPY = "SectorDetail";

/** The 12 business categories: the 11 of the wireframe (01–11), then legal aid. */
export const BUSINESS_INSURANCES: BusinessInsurance[] = [
  // Figma `1339:5042` (docs/assets/figma/insurance-liability-1339-5042.png).
  {
    key: "liability",
    slug: "liability",
    detail: {
      heroImage: `${INSURANCES}/office-handshake-glass-meeting-room.webp`,
      blocks: [
        {
          key: "operatingLiability",
          copy: `${SECTOR_COPY}.retail.blocks.operatingLiability`,
          // The electrician, per the redrawn frame (`1339:5042`).
          image: `${INSURANCES}/electrician-switchboard.webp`,
          imageSide: "right",
          toggles: ["thirdPartyDamage", "whatCovered", "extensions"],
        },
        {
          key: "directorsLiability",
          copy: `${SECTOR_COPY}.financial.blocks.directorsLiability`,
          image: `${INSURANCES}/phone-security-shield-icon.webp`,
          // Shifts the photo left so the shield clears the arched corner.
          imagePosition: "object-[70%_50%]",
          imageSide: "left",
          toggles: ["personalAssets", "whatCovered"],
        },
        {
          key: "professionalLiability",
          copy: `${SECTOR_COPY}.services.blocks.professionalLiability`,
          image: `${INSURANCES}/nurse-handshake-reception.webp`,
          imageSide: "right",
          toggles: ["professionsCover", "whatCovered"],
        },
        {
          key: "objectiveLiability",
          copy: `${SECTOR_COPY}.retail.blocks.objectiveLiability`,
          image: `${INSURANCES}/children-cheering-festival-crowd.webp`,
          imageSide: "left",
          toggles: ["fireExplosionCover", "whatCovered"],
        },
        {
          // The frame's body here is marine's copy pasted in ("…binnen het
          // maritieme gebeuren…"), so this uses production's real recall text.
          key: "recall",
          copy: `${SECTOR_COPY}.production.blocks.recall`,
          image: "/images/sectors/production/businessman-declining-sales-chart.webp",
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
        {
          key: "environmentalLiability",
          copy: `${SECTOR_COPY}.energy.blocks.environmentalLiability`,
          image: `${INSURANCES}/worker-gas-mask-hazard-tape.webp`,
          imageSide: "left",
          toggles: ["againstClaims", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1341:5524`, where the category is renamed "eigendom". Its third tab
  // reads "beroepsaansprakelijkheid", which looks like a leftover from the
  // liability frame, so electronics keeps that slot until Janne says otherwise.
  {
    key: "goods",
    slug: "property",
    detail: {
      heroImage: `${INSURANCES}/hands-protecting-model-house.webp`,
      blocks: [
        // Brand first, as the basis (client, 2026-11-28).
        {
          key: "fire",
          copy: `${SECTOR_COPY}.it.blocks.fire`,
          image: `${INSURANCES}/signing-contract-advisor.webp`,
          imageSide: "right",
          toggles: ["materialDamage", "whatCovered"],
        },
        {
          key: "businessDamage",
          copy: `${SECTOR_COPY}.production.blocks.businessDamage`,
          image: `${INSURANCES}/handing-pen-contract-clipboard.webp`,
          imageSide: "right",
          toggles: ["economicRecovery", "compensationFormulas"],
        },
        {
          key: "machineBreakdown",
          copy: `${SECTOR_COPY}.production.blocks.machineBreakdown`,
          image: `${INSURANCES}/excavator-tipped-over-roadside.webp`,
          imageSide: "left",
          toggles: ["protectMachinePark", "whatCovered", "policyExtensions"],
        },
        {
          key: "electronics",
          copy: `${SECTOR_COPY}.media.blocks.electronics`,
          image:
            "/images/sectors/it/male-hands-holding-professional-camera-looks-photos-sitting-cafe-with-laptop-8353-6240-aspect-ratio-590-480.avif",
          imageSide: "left",
          toggles: ["electronicsSecured", "whatCovered", "additionalCover"],
        },
        {
          key: "art",
          image: `${INSURANCES}/sculptor-chiselling-statue.webp`,
          imageSide: "right",
          toggles: ["secureArt", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1267:3793` (docs/assets/figma/insurance-construction-1267-3793.png).
  {
    key: "construction",
    slug: "construction-risks",
    detail: {
      heroImage: `${INSURANCES}/construction-site-aerial.webp`,
      blocks: [
        {
          key: "abr",
          copy: `${SECTOR_COPY}.construction.blocks.abr`,
          image: "/images/sectors/construction/worker-drilling-wooden-plank.webp",
          imageSide: "right",
          toggles: ["peaceOfMind", "whatCovered"],
        },
        {
          key: "tenYearLiability",
          copy: `${SECTOR_COPY}.construction.blocks.tenYearLiability`,
          image: `${INSURANCES}/architect-drawing-floor-plan.webp`,
          imageSide: "left",
          toggles: ["seriousDefects", "coveredProjects"],
        },
      ],
    },
  },
  // Figma `1267:4112` (docs/assets/figma/insurance-vehicles-1267-4112.png).
  // Every block here is new copy; none of the sectors carries these policies.
  {
    key: "vehicles",
    slug: "vehicles",
    detail: {
      heroImage: `${INSURANCES}/truck-motion-tunnel.webp`,
      blocks: [
        {
          key: "carLiability",
          image: `${INSURANCES}/parked-cars-row.webp`,
          imageSide: "right",
          toggles: ["completeCover", "whatCovered", "extensions"],
        },
        {
          key: "carOmnium",
          image: `${INSURANCES}/hand-opening-car-door.webp`,
          imageSide: "left",
          toggles: ["tailoredOmnium", "whatCovered"],
        },
        {
          key: "truckLiability",
          image: `${INSURANCES}/blue-truck-highway.webp`,
          imageSide: "right",
          toggles: ["thirdPartyDamage", "whatCovered"],
        },
        {
          key: "truckOmnium",
          image: `${INSURANCES}/red-truck-crashed-roadside.webp`,
          imageSide: "left",
          toggles: ["transportSector", "whatCovered"],
        },
        {
          key: "busLiability",
          image: `${INSURANCES}/blue-bus-city-motion.webp`,
          imageSide: "right",
          toggles: ["legallyRequired", "whatCovered"],
        },
        {
          key: "busOmnium",
          image: `${INSURANCES}/bus-door-closeup.webp`,
          imageSide: "left",
          toggles: ["coachOmnium", "whatCovered"],
        },
        {
          key: "transportMachineBreakdown",
          image: `${INSURANCES}/mobile-crane-cab.webp`,
          imageSide: "right",
          toggles: ["machinesInTransit", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1267:4508` (docs/assets/figma/insurance-transport-1267-4508.png).
  {
    key: "transport",
    slug: "transport",
    detail: {
      heroImage: "/images/sectors/logistics/worker-walking-truck-dock.webp",
      blocks: [
        {
          key: "cmr",
          copy: `${SECTOR_COPY}.logistics.blocks.cmr`,
          image: `${INSURANCES}/workers-hi-vis-tablet-trucks.webp`,
          imageSide: "right",
          toggles: ["anyTransport", "whatCovered", "extraCover"],
        },
        {
          key: "tca",
          copy: `${SECTOR_COPY}.logistics.blocks.tca`,
          image: "/images/sectors/logistics/attaching-trailer-tow-hitch.webp",
          imageSide: "left",
          toggles: ["rentedContainers", "whatCovered"],
        },
        {
          key: "lpp",
          copy: `${SECTOR_COPY}.logistics.blocks.lpp`,
          image:
            "/images/sectors/logistics/driver-blue-truck-shirt-cell-brought-goods-min-scaled-aspect-ratio-590-480-scaled.webp",
          imageSide: "right",
          toggles: ["completeSolution", "whatCovered"],
        },
        // Added 2026-11-28 (client's text document); photos picked from the
        // existing library until Janne chooses her own.
        {
          key: "cargoInsurance",
          image: "/images/sectors/logistics/courier-van-fragile-parcels.webp",
          imageSide: "left",
          toggles: ["whatCovered", "goodToKnow"],
        },
        {
          key: "transportPackages",
          image: "/images/sectors/logistics/worker-clipboard-delivery-van.webp",
          imageSide: "right",
          toggles: [],
        },
      ],
    },
  },
  // Figma `1267:4857` (docs/assets/figma/insurance-marine-1267-4857.png).
  {
    key: "marine",
    slug: "marine",
    detail: {
      heroImage: "/images/sectors/marine/sport-fishing-boat-ocean.webp",
      blocks: [
        {
          key: "inlandShipping",
          copy: `${SECTOR_COPY}.marine.blocks.inlandShipping`,
          image: "/images/sectors/marine/ropes-tied-metal-bollard-min-scaled-aspect-ratio-590-480-scaled.webp",
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
        {
          key: "cargo",
          copy: `${SECTOR_COPY}.marine.blocks.cargo`,
          image: "/images/sectors/marine/cargo-ship-containers-deck.webp",
          imageSide: "left",
          toggles: ["possibleCover", "specificExtensions", "whatCovered"],
        },
        {
          key: "pleasureBoats",
          image: `${INSURANCES}/sailing-yacht-marina.webp`,
          imageSide: "right",
          toggles: ["possibleCover", "whatCovered"],
        },
        {
          key: "otherMaritime",
          copy: `${SECTOR_COPY}.marine.blocks.otherMaritime`,
          image: "/images/sectors/marine/port-workers-container-crane.webp",
          imageSide: "left",
          toggles: ["possibleCover", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1267:5350`. Single block, so the pairing follows from the photos'
  // shapes (the wide one is the hero).
  {
    key: "workAccidents",
    slug: "work-accidents",
    detail: {
      heroImage: `${INSURANCES}/hard-hat-on-worksite-floor.webp`,
      blocks: [
        {
          key: "workplaceAccidents",
          copy: `${SECTOR_COPY}.services.blocks.workplaceAccidents`,
          image: `${INSURANCES}/warehouse-worker-falling-boxes.webp`,
          imageSide: "right",
          toggles: ["peaceOfMind", "whatCovered", "extensions"],
        },
      ],
    },
  },
  // Figma `1267:5564`.
  {
    key: "digitalRisks",
    slug: "digital-risks",
    detail: {
      heroImage: `${INSURANCES}/hands-typing-laptop-city.webp`,
      blocks: [
        {
          key: "cyber",
          copy: `${SECTOR_COPY}.services.blocks.cyber`,
          image: "/images/sectors/it/business-team-laptop-meeting.webp",
          imageSide: "right",
          toggles: ["assistanceProtection", "whatCovered"],
        },
        // Added 2026-11-28 (client's text document); photo from the library.
        {
          key: "fraud",
          image: "/images/sectors/financial/secure-login-padlock-laptop.webp",
          imageSide: "left",
          toggles: ["whatCovered", "goodToKnow"],
        },
      ],
    },
  },
  // Figma `1267:5738` (docs/assets/figma/insurance-events-1267-5738.png).
  {
    key: "events",
    slug: "events",
    detail: {
      heroImage: `${INSURANCES}/conference-audience-speaker.webp`,
      blocks: [
        {
          key: "event",
          copy: `${SECTOR_COPY}.media.blocks.event`,
          image: "/images/sectors/media-events/dancers-outdoor-performance.webp",
          imageSide: "right",
          toggles: ["financialConsequences", "whatCovered"],
        },
        {
          key: "cancellation",
          copy: `${SECTOR_COPY}.media.blocks.cancellation`,
          image: "/images/sectors/media-events/wet-folding-chairs-lawn.webp",
          imageSide: "left",
          toggles: ["cancelWithoutWorries", "whatCovered"],
        },
        {
          key: "organiserLiability",
          copy: `${SECTOR_COPY}.media.blocks.organiserLiability`,
          image: "/images/sectors/media-events/youth-sports-team-huddle.webp",
          imageSide: "right",
          toggles: ["helpingHands", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1267:6027`.
  {
    key: "bicycle",
    slug: "bicycle",
    detail: {
      heroImage: `${INSURANCES}/family-cycling-mountains.webp`,
      blocks: [
        {
          key: "bicycle",
          image: `${INSURANCES}/road-cyclist-sunlit.webp`,
          imageSide: "right",
          toggles: ["carefreeCycling", "whatCovered"],
        },
      ],
    },
  },
  // Figma `1267:6220`.
  {
    key: "sport",
    slug: "sport",
    detail: {
      heroImage: `${INSURANCES}/basketball-hoop-sky.webp`,
      blocks: [
        {
          key: "personalAccident",
          image: `${INSURANCES}/footballer-stadium-seats.webp`,
          imageSide: "right",
          toggles: ["incomeGuarantee", "whatCovered"],
        },
      ],
    },
  },
  // Added 2026-11-28 (client's text document): legal aid for businesses.
  // Not drawn in Figma yet; the tab's photo comes from the library and the
  // hero image is unused by the business hero.
  {
    key: "businessLegalAid",
    slug: "legal-aid",
    detail: {
      heroImage: `${INSURANCES}/signing-contract-advisor.webp`,
      blocks: [
        {
          key: "legalAssistance",
          image: `${INSURANCES}/businesswoman-signing-at-desk.webp`,
          imageSide: "right",
          toggles: ["whatCovered", "goodToKnow"],
        },
      ],
    },
  },
];

/**
 * One band of a personal insurance page (Figma `1345:16162`, cached as
 * docs/assets/figma/insurance-legal-aid-1345-16162.png). Copy lives under
 * `PersonalInsurance.<insurance>.sections.<section>`: a `title`, an optional
 * `lead`, and per item a `title` and optional `body`.
 *
 * - `cards`: numbered cards with an arched corner on white ("Bij welke
 *   geschillen?", "Meer dan brand alleen").
 * - `spotlight`: a full-bleed photo with a white card (title, lead, button)
 *   rising out of it over a navy band listing the items with checks ("Wat wordt
 *   vergoed?"). The photo is the insurance's `image`; `sections.<s>.button`
 *   overrides the button label.
 * - `options`: two cards on sky, white then navy, labelled "optie 1/2"
 *   ("Gekoppeld of apart?").
 * - `tiers`: the car page's three steps from the legal minimum to full cover;
 *   copy per tier under `tiers.<tier>` (`eyebrow`, `title`, `body`, and the
 *   tier's `list.<x>` or `options.<o>.{title,body}`).
 * - `notes`: "Aanvullende waarborgen" (`<insurance>.extras`) beside the navy
 *   "Bijzondere situaties" card (`<insurance>.special.{lead,question}`).
 *
 * Only the legal-aid frame was exported, so the other pages map their frame
 * text onto these same bands; check them against Figma when it is readable again.
 */
export type PersonalItem = { key: string; badge?: "help" };

export type PersonalTier = {
  key: string;
  badge?: "required";
  /** Bare bullet points ("rechtsbijstand, glasbreuk, …"). */
  list?: string[];
  /** Sub-options with a title and a line each (mini- vs volledige omnium). */
  options?: string[];
};

export type PersonalSection =
  | { kind: "cards"; key: string; items: PersonalItem[] }
  | { kind: "spotlight"; key: string; items: string[] }
  | { kind: "options"; key: string; items: string[] }
  | { kind: "tiers"; key: string; tiers: PersonalTier[] }
  | { kind: "notes" };

/** A personal ("Particulier") category, which also has its own detail page. */
export type PersonalInsurance = InsuranceCategory & {
  /** The spotlight band's photo; a placeholder holds its place until it lands. */
  image?: string;
  sections: PersonalSection[];
};

const cards = (key: string, items: (string | PersonalItem)[]): PersonalSection => ({
  kind: "cards",
  key,
  items: items.map((i) => (typeof i === "string" ? { key: i } : i)),
});
const spotlight = (key: string, items: string[]): PersonalSection => ({
  kind: "spotlight",
  key,
  items,
});
const NOTES: PersonalSection = { kind: "notes" };

/**
 * Personal categories, in the personal home grid's order (Figma `789:1276`),
 * with pension & death, which has a page but is not in that grid yet, last.
 * Intro and section copy lives under `PersonalInsurance.<key>`.
 */
export const PERSONAL_INSURANCES: PersonalInsurance[] = [
  {
    // Figma `1232:1159`.
    key: "fire",
    slug: "fire",
    image: `${INSURANCES}/woman-laptop-living-room.webp`,
    sections: [
      cards("risks", ["fire", "storm", "flood", "water", "glass", "electrical"]),
      spotlight("buildingContents", ["building", "contents"]),
      NOTES,
    ],
  },
  {
    // Figma `1232:1502`.
    key: "car",
    slug: "car",
    image: `${INSURANCES}/classic-car-container-terminal.webp`,
    sections: [
      {
        kind: "tiers",
        key: "build",
        tiers: [
          { key: "basic", badge: "required" },
          { key: "extend", list: ["legalAid", "driver", "glass", "theft"] },
          { key: "full", options: ["mini", "full"] },
        ],
      },
      spotlight("oldtimer", ["agreedValue", "usage", "omnium"]),
    ],
  },
  {
    // Figma `1232:1702`. Card order and copy per the 2026-10-16 board export.
    key: "art",
    slug: "art",
    image: `${INSURANCES}/painter-in-studio.webp`,
    sections: [
      cards("risks", ["theft", "fire", "water", "damage", "loss"]),
      spotlight("locations", ["home", "transit", "exhibited"]),
    ],
  },
  {
    // Figma `1232:1902`.
    key: "sportEvent",
    slug: "sport-event",
    image: `${INSURANCES}/surfer-on-wave.webp`,
    sections: [
      cards("risks", ["accidents", "liability", "sportsEquipment", "cancellation", "rentedEquipment"]),
      spotlight("roles", ["athlete", "organiser", "cancellation"]),
    ],
  },
  {
    // Figma `1249:2672`.
    key: "family",
    slug: "family",
    image: `${INSURANCES}/football-on-lawn.webp`,
    sections: [
      cards("insured", ["partner", "children", "household", "pets", "help"]),
      spotlight("examples", ["onTheRoad", "sport", "pet"]),
      NOTES,
    ],
  },
  {
    // Figma `1249:2272`.
    key: "pleasureBoats",
    slug: "pleasure-boats",
    image: `${INSURANCES}/lifebuoy-boat-deck.webp`,
    sections: [
      cards("risks", ["theft", "storm", "collision", "fire", "vandalism", "transport"]),
      spotlight("onBoard", ["occupants", "equipment", "assistance"]),
      NOTES,
    ],
  },
  {
    // Figma `1345:16162`. Option 2's text repeats option 1's in the frame;
    // Janne is rewriting it.
    key: "legalAid",
    slug: "legal-aid",
    image: `${INSURANCES}/businesswoman-signing-at-desk.webp`,
    sections: [
      cards("disputes", ["work", "housing", "traffic", "purchases", "tax"]),
      spotlight("reimbursed", ["lawyer", "experts", "procedure"]),
      { kind: "options", key: "linked", items: ["addOn", "standalone"] },
    ],
  },
  {
    // Figma `1347:17469`.
    key: "hospitalisation",
    slug: "hospitalisation",
    // The same photo as legal aid, as drawn (2026-10-16 board export).
    image: `${INSURANCES}/businesswoman-signing-at-desk.webp`,
    sections: [
      cards("reimbursed", ["stay", "fees", "beforeAfter", "dayCare", "seriousIllness", "medication"]),
      spotlight("formula", ["individual", "employer", "afterCareer"]),
    ],
  },
  {
    // Figma `1347:16532`.
    key: "pensionDeath",
    slug: "pension-death",
    image: `${INSURANCES}/hourglass-on-beach.webp`,
    sections: [
      cards("pillars", [
        "statutory",
        { key: "workplace", badge: "help" },
        { key: "savings", badge: "help" },
        "free",
      ]),
      spotlight("death", ["term", "mortgage", "funeral"]),
      NOTES,
    ],
  },
];

/** Look up a business insurance that has a detail page, by its URL slug. */
export function getBusinessInsuranceBySlug(
  slug: string,
): (BusinessInsurance & { detail: BusinessInsuranceDetail }) | undefined {
  const insurance = BUSINESS_INSURANCES.find((i) => i.slug === slug);
  return insurance?.detail
    ? (insurance as BusinessInsurance & { detail: BusinessInsuranceDetail })
    : undefined;
}

/** Look up a personal insurance by its URL slug. */
export function getPersonalInsuranceBySlug(
  slug: string,
): PersonalInsurance | undefined {
  return PERSONAL_INSURANCES.find((i) => i.slug === slug);
}
