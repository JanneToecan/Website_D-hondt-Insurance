/**
 * An insurance's own detail page, reached from a sector page:
 * /{locale}/business/sectors/{sector}/{product}.
 *
 * The page belongs to the **insurance, not the sector** (confirmed with Janne,
 * 2026-10-15): CMR reads the same whichever sector links to it. The sector only
 * sets the breadcrumb and the "onze andere verzekeringen voor de … sector" cards,
 * which list the sector's other blocks that have a page here.
 *
 * Built from the 2026-10-15 Figma frames (docs/wireframes-2026-10-15.md); the
 * template is CMR `1341:9278` (docs/assets/figma/sector-logistics-cmr-1341-9278.png).
 * As everywhere else, this file holds the language-neutral structure and the copy
 * lives under `ProductDetail.<key>`:
 *
 * - `title`, `teaser` (the card text), `intro.heading`, `intro.body` (paragraphs
 *   split on blank lines), `cta.heading` and an optional `cta.body`
 * - `sections.<section>.title` and an optional `.lead`
 * - `sections.<section>.items.<item>.title` and an optional `.body`
 * - `sections.<section>.aside.*` (see `DetailAside`)
 *
 * The copy is the frames' and **not final**: the CEO is still reviewing it.
 */

import type { Sector } from "@/config/sectors";

/** The small pill after an item's title. */
export type ItemBadge = "extra" | "optional";

export type DetailItem = {
  key: string;
  badge?: ItemBadge;
};

/**
 * A card under the section's lead, in the left column:
 * - `stat`: navy card with `aside.label`, a big `aside.value` and an
 *   `aside.caption` (CMR's "Maximale tussenkomst € 335.000 per schadegeval");
 * - `note`: the same card with any of `aside.label`, `aside.title` and
 *   `aside.text` ("Geldig in …", "Goed om te weten …").
 */
export type DetailAside = "stat" | "note";

/**
 * How a section marks its items: `check` for what the policy covers, `plus` for
 * what can be added, `numbered` for an ordered list (LPP's five liabilities,
 * business damage's compensation formulas).
 */
export type DetailSectionStyle = "check" | "plus" | "numbered";

export type DetailSection = {
  key: string;
  style: DetailSectionStyle;
  items: DetailItem[];
  aside?: DetailAside;
};

export type ProductDetail = {
  /** Translation key under `ProductDetail`; also the sector block key it serves. */
  key: string;
  /** English URL slug. */
  slug: string;
  /** Optional until the designer delivers the photos; a placeholder holds the arch. */
  image?: string;
  sections: DetailSection[];
};

const check = (key: string, items: (string | DetailItem)[], aside?: DetailAside): DetailSection => ({
  key,
  style: "check",
  items: items.map((i) => (typeof i === "string" ? { key: i } : i)),
  aside,
});

const plus = (key: string, items: (string | DetailItem)[], aside?: DetailAside): DetailSection => ({
  key,
  style: "plus",
  items: items.map((i) => (typeof i === "string" ? { key: i } : i)),
  aside,
});

const numbered = (key: string, items: string[], aside?: DetailAside): DetailSection => ({
  key,
  style: "numbered",
  items: items.map((key) => ({ key })),
  aside,
});

export const PRODUCT_DETAILS: ProductDetail[] = [
  // Construction — Figma `1336:2634`, `1336:3200`, `1337:3579`, `1339:4345`.
  {
    key: "abr",
    slug: "abr",
    sections: [
      check("covered", [
        "section1",
        "section2",
        "siteTheft",
        { key: "siteEquipment", badge: "optional" },
      ]),
    ],
  },
  {
    key: "tenYearLiability",
    slug: "ten-year-liability",
    image: "/images/sectors/construction/architect-compass-floor-plan.webp",
    sections: [check("projects", ["homesBelgium", "closedShell", "architectRequired"])],
  },
  {
    // Logistics' frame (`1343:12110`) is a copy of construction's, on purpose.
    key: "fire",
    slug: "fire",
    sections: [
      check("covered", [
        "fireScorch",
        "lightning",
        "storm",
        "water",
        "glass",
        "liability",
        "naturalDisasters",
        "electrical",
        "theft",
        "legalAid",
      ]),
    ],
  },
  {
    // Construction's and production's frames differ by one clause; the text
    // follows construction's until the CEO's copy replaces both.
    key: "machineBreakdown",
    slug: "machine-breakdown",
    sections: [
      check("covered", ["humanError", "internalFactors", "externalFactors", "overheating"]),
      plus("extensions", ["fireExplosion", "theft", "water", "businessDamage"]),
    ],
  },

  // Logistics — Figma `1341:9278`, `1341:9781`, `1341:10145`, `1341:10925`,
  // `1343:11378`.
  {
    key: "cmr",
    slug: "cmr",
    sections: [
      check("covered", ["damageLoss", "lateDelivery", "theftHandling"], "stat"),
      plus("extras", [
        { key: "uncoupledTrailers", badge: "extra" },
        { key: "grossNegligence", badge: "extra" },
      ]),
    ],
  },
  {
    key: "tca",
    slug: "tca",
    sections: [check("covered", ["lossDamage", "ownerLiability", "towingCosts"], "note")],
  },
  {
    key: "lpp",
    slug: "lpp",
    sections: [
      numbered("liabilities", [
        "contractual",
        "extraContractual",
        "professional",
        "tca",
        "cmr",
      ]),
      check("covered", [
        "lossDamage",
        "cabotage",
        "subcontracted",
        "errorsOmissions",
        "temperatureControlled",
        "clearanceCosts",
        "contamination",
      ]),
    ],
  },
  {
    key: "operatingLiability",
    slug: "operating-liability",
    sections: [
      numbered("types", ["operating", "afterDelivery"]),
      check("covered", [
        "bodily",
        "material",
        "immaterial",
        "defectiveWork",
        "productLiability",
      ]),
      plus(
        "extensions",
        [
          { key: "entrustedGoods", badge: "optional" },
          { key: "rentedGoods", badge: "optional" },
        ],
        "note",
      ),
    ],
  },
  {
    key: "professionalLiability",
    slug: "professional-liability",
    sections: [
      check("covered", ["bodily", "immaterial", "material"], "note"),
      plus("extensions", [
        { key: "operatingLiability", badge: "optional" },
        { key: "legalAid", badge: "optional" },
      ]),
    ],
  },

  // Production — Figma `1344:12863`, `1344:13362`, `1344:13776`.
  {
    key: "businessDamage",
    slug: "business-damage",
    sections: [
      check("covered", ["financialLoss", "fixedCosts", "continuationCosts"], "note"),
      numbered("formulas", ["flatRate", "revenue", "operatingCosts"]),
    ],
  },
  {
    key: "recall",
    slug: "recall",
    sections: [
      check("covered", [
        "recallCosts",
        "redistribution",
        "rehabilitation",
        "disposal",
        "businessDamage",
        "fees",
      ]),
    ],
  },
];

export function getProductDetailByKey(key: string): ProductDetail | undefined {
  return PRODUCT_DETAILS.find((p) => p.key === key);
}

/** A sector's insurances that have a page here, in the sector's block order. */
export function getSectorProducts(sector: Sector): ProductDetail[] {
  return (sector.detail?.blocks ?? [])
    .map((block) => getProductDetailByKey(block.key))
    .filter((p): p is ProductDetail => p !== undefined);
}
