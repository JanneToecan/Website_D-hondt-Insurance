/**
 * The directie ("Ontmoet onze directie") shown on /{locale}/about.
 *
 * Names are proper nouns and stay identical in every language; the job titles
 * are translated via `About.leadership.roles.<role>`. Order matches the
 * wireframe (left to right).
 */

export type LeadershipRole = "directorChair" | "director" | "ceo" | "coo";

/**
 * Where the portrait's crop window sits. The near-square frame shows ~63% of
 * these tall source photos, so the framing has to be chosen per shot: `center`
 * suits the ones taken further back, `low` drops the window so a face sitting
 * around 43% of the source is lifted towards the top of the frame.
 */
export type PortraitFocus = "center" | "low";

export type LeadershipMember = {
  /** Proper noun — never translated. */
  name: string;
  role: LeadershipRole;
  /** Portrait under public/images/about/. */
  image: string;
  focus: PortraitFocus;
};

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: "Leen Gezelle",
    role: "ceo",
    image: "/images/about/leen-gezelle.webp",
    focus: "low",
  },
  {
    name: "Kurt D'hondt",
    role: "directorChair",
    image: "/images/about/kurt-dhondt.webp",
    focus: "center",
  },
  {
    name: "Matthias De Croock",
    role: "director",
    image: "/images/about/matthias-de-croock.webp",
    focus: "low",
  },
  {
    name: "Louic Matthijs",
    role: "coo",
    image: "/images/about/louic-matthijs.webp",
    focus: "center",
  },
];

/**
 * "Enkele cijfers" counters. The values are data (not copy), so they live here;
 * the labels are translated via `About.figures.<key>`.
 */
export type AboutFigure = {
  key: "offices" | "employees" | "languages";
  value: number;
};

export const ABOUT_FIGURES: AboutFigure[] = [
  { key: "offices", value: 3 },
  { key: "employees", value: 40 },
  { key: "languages", value: 13 },
];
