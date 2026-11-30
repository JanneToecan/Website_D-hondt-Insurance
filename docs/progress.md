# Progress & handoff

Living status doc so work continues cleanly across devices/sessions. Conventions
live in [`/CLAUDE.md`](../CLAUDE.md); this file is the "where we are / what's next".

## Where we are — 2026-09-28, later (all 11 business insurance pages built)

Janne delivered the other 9 business insurance frames and a `Verzekeringen/`
photo folder, so every `/business/insurances/<slug>` page now exists. Nothing
404s from the insurance grid any more. Build is clean (612 static pages). Details
are in `docs/asset-manifest.md` (both "2026-09-28 … later" sections).

- **Only config and copy were needed.** It was the same template, and nearly every
  block reuses a sector's copy through `copy`. New copy: voertuigen's 7 blocks,
  marine's *pleziervaartuigen*, *fietsverzekering*, the sporters' personal
  accident block, and one intro per page. Janne's intros replace my stand-in for
  goods.
- **Toggle bodies of the new blocks are mine** (placeholders, as with every
  sector). Same review caveat as before. The sport intro in the frame reads "Wij
  zorgen **we** voor…"; the doubled word was dropped.
- **Photos.** 20 are new; 13 were already in the library; the Aansprakelijkheid
  and Property folders held the real originals of what was exported from Figma
  earlier, and those now serve as the masters. The non-profit sector got its new
  header. Three delivered originals are small: the crashed truck at 900px, and
  the voertuigen and bouwrisico's heroes at 1920px.

## Where we are — 2026-09-28 (first business insurance pages: liability, goods)

Janne added the business insurance detail template. `/business/insurances/liability`
and `/business/insurances/goods` now exist. The other 9 business categories still
404 until their frames arrive. Build is clean (486 static pages).

- **Structure.** The page renders `SectorHero`, then `InsuranceDetailIntro`
  ("< terug naar overzicht" + "Verzekeringen op maat"), then the navy
  `InsuranceAnchorBar`, then `SectorBlocks`. The layout's CTA band closes the page.
  `SectorBlocks` gained a `namespace` prop and an anchor `id` per row.
- **Copy is reused, not duplicated.** Every block except goods' *kunstverzekering*
  already exists on a sector page with identical title, body and toggles. The block
  config points at it through a new `copy` path (`SectorDetail.retail.blocks…`).
  To add the next business insurance, give it a `detail` in `config/insurances.ts`
  and an `InsuranceDetail.<key>.intro`.
- **Photos came from Figma, not a delivery.** 11 of the 13 are new. See the asset
  manifest. Ask Janne for the originals if she has larger ones.
- **Needs review:**
  - the goods intro, which I reworded because the frame repeats liability's intro;
  - the two kunstverzekering toggle bodies, which are placeholders written by me;
  - liability's recall block, which uses production's recall copy because the
    frame has marine's text.
- **Figma budget:** this pull used 1 `get_metadata`, 2 screenshots and 2
  `download_assets` calls. Together with the 2 reads on 2026-09-25, that makes 7
  calls in September. The Starter plan allows 6 read calls per month, so it's
  unclear whether `download_assets` counts. Expect to be rate-limited until October.

## Where we are — 2026-09-25 (Wonen & Leven insurance pages built)

Janne added six personal-insurance frames; all six are now real pages at
`/{locale}/personal/insurances/{slug}`, replacing the lorem stub. Layout is shared:
`SectorHero` with the photo, `SectorIntro` on the sky band (`tone="sky"`, no pill),
then the new `OtherPersonalInsurances` grid, whose cell and advice tile are now
exported from `InsuranceGrid`. Build is clean (458 static pages). Details and
photo mapping are in `docs/asset-manifest.md` (2026-09-25 batch).

- **The lineup changed to match the frames**: brand, auto, kunst, sport & event,
  familiale, pleziervaartuigen. `home` (woning) and `legal-aid` (rechtsbijstand)
  were **dropped** — neither has a frame, and brand's copy covers "woning en
  inboedel". `art` and `pleasure-boats` are new. The header panel and the personal
  home grid follow `PERSONAL_INSURANCES`, so they changed with it.
- **Sport & event still shows the lorem intro** (`stub: true`): its frame
  (`1232:1902`) repeats the brand copy word for word. Ask Janne for the real text.
- Janne's "overige" grid lists the same five in every frame, including the page's
  own category. The code shows the five *other* ones instead.
- Its teasers in the frames are all a placeholder ("Van BA uitbating … tot
  recall"), so the grid uses the existing `Insurances.<key>.teaser` copy. The two
  new teasers (art, pleasure boats) are mine, so they should be reviewed.
- The **Aansprakelijkheid** frame (`1257:1435`) was skipped, at the user's request. It
  looks like a copy of another frame.

## Where we are — 2026-08-27 (backend removed — Combell + SharePoint)

**The client ruled out AWS and a separate backend.** The `Website-Backend` project is
deleted; this repo no longer talks to any API of its own. Lint + build clean, 458
static pages (was 476 — the admin and the two newsletter opt-in pages are gone).

New shape: one Next app on a **Combell Node.js instance**, with four route handlers
that mail each submission and file its metadata in **SharePoint** over Microsoft Graph.
See [`architecture.md`](architecture.md), [`hosting-combell.md`](hosting-combell.md)
and [`sharepoint.md`](sharepoint.md).

### Removed
- `app/admin/*` (6 routes), `components/admin/*` (8), `lib/admin/`, `lib/api/admin.ts`,
  `AdminDevLink`, and the `Admin` translation namespace in nl + en.
- `packages/api-client` — it existed only to share the dead backend's OpenAPI
  contract. Wire types are now hand-written in `lib/api/types.ts`.
- `/newsletter/confirm` and `/newsletter/unsubscribe` plus their components and
  translation keys. The mail platform hosts those now.
- `docs/backend-plan.md` (465 lines describing the removed service; in git history).
- `NEXT_PUBLIC_API_URL`. Every form now posts **same-origin** to `/api/…`, so there is
  no base URL to configure and no CORS.

### Added
- `app/api/{claims,contact,applications,newsletter}/route.ts`.
- `lib/server/{env,mail,sharepoint,submission}.ts`, all `import "server-only"`.
  Graph runs on plain `fetch` — three calls did not justify the SDK.
- `apps/web/.env.example`. Note `apps/web/.gitignore` needed an explicit
  `!.env.example`: its `.env*` was overriding the root's negation, so the template
  would have been silently untracked.
- Root `serve` script — Combell's pipeline requires both `build` and `serve`, and
  honours `$PORT` because the port is chosen in their control panel.

### Decisions worth remembering
- **"No backend" cannot mean "no server-side code."** Mail and SharePoint both need a
  credential, and anything in the browser bundle is public. Route handlers inside the
  same app were chosen over a browser-called Power Automate flow precisely because the
  flow's trigger URL would have been readable in view-source and postable by anyone.
- **Visitors never sign in.** Graph client-credentials — the site authenticates as
  itself. This was the client's main worry and it is worth restating: the forms look
  and behave exactly as before.
- **Mail mandatory, SharePoint best-effort.** Losing the row loses the record; losing
  the mail loses the enquiry. `SHAREPOINT_MODE=off` ships today and mails only.
- **The newsletter's double opt-in could not survive.** It needs a datastore for
  pending tokens. Rather than store unconfirmed addresses (weaker GDPR-wise than what
  existed), it was handed to a mail platform that does opt-in properly.
- **CV upload is now live** — 4 MB cap, PDF/Word, enforced in the browser *and* the
  route. It goes to a SharePoint document library **and** rides along as a mail
  attachment, so a failed upload still delivers the CV to HR.

### Blocked on the client / Combell
- Entra app registration (`Sites.Selected`, **not** `Sites.ReadWrite.All`) and the
  three SharePoint lists + CV library. Until then `SHAREPOINT_MODE=off`.
- SMTP mailbox on the hosted domain; `MAIL_FROM` must belong to it.
- Newsletter provider account — **the form answers 503 until its four env vars are
  set.** Deliberately not a fake success.
- Confirm with Combell: environment variables, and whether their pipeline runs pnpm.

### Local dev harness (added 2026-08-28)
Neither Combell nor the D'Hondt SharePoint was accessible yet, so the whole flow was
made testable on a laptop with nothing installed — no Docker, no Mailpit, no tenant.
`MAIL_TRANSPORT=console` renders the mail to the terminal and `.mail-preview/`;
`SHAREPOINT_MODE=dry-run` logs the row and saves CVs to `.sharepoint-dryrun/`.
`MAIL_TRANSPORT=ethereal` gives a real SMTP round trip with a web preview.

Both dev settings **throw when `NODE_ENV=production`** — a live site that quietly
logged claims instead of mailing them would look exactly like a working one.

`SHAREPOINT_ENABLED` (boolean) became `SHAREPOINT_MODE` (`off`/`dry-run`/`live`), and
list ids moved out of `graphConfig()` into `listIds()`/`cvDriveId()` so dry-run can
name its destination without any Graph credentials existing.

Verified end-to-end: all four routes, field mapping for mail and SharePoint columns,
reference generation, and the validation paths (422 missing, 422 no consent, 415 wrong
CV type, 413 >4 MB, 400 bad JSON, 503 newsletter unconfigured).

**The harness caught a real bug in itself:** nodemailer's `jsonTransport` rewrites
`attachment.content` in place to a base64 string, so the preview wrote an unopenable
"PDF" full of base64 text. The bytes are now snapshotted before `sendMail`. CV round
trip is byte-identical in both the mail preview and the dry-run upload.

### Still open from before
- The client can no longer edit copy themselves — it lives in `config/*.ts` and
  `translations/*.json`. That is the real cost of dropping the admin; say it out loud.
- reCAPTCHA is still unwired (no keys, v2 vs v3 undecided). `captcha_token` stays in
  the payload contract, always null.

## Where we are — 2026-08-27 (four sectors built: voeding & brouwerij, energie, financiële instellingen, vastgoed)

All four now render real pages. **Only three stubs remain**: `services`,
`nonprofit`, `selfEmployed`. Lint + build clean; 476 static pages prerendered,
and none of the four renders `ImagePlaceholder` — all 20 delivered photos are in
use (food-beverage 6, energie 4, financial 5, real-estate 5).

Same split as every other sector: structure in `config/sectors.ts`, copy under
`SectorDetail.<key>` in nl + en, the other five locales falling back to nl.

- **Almost nothing was retyped.** Every block body in the four frames already
  existed in the repo as approved copy, so the translation entries were
  *generated* by deep-copying the source objects rather than transcribing them:
  `professionalLiability` ← logistics, `directorsLiability` /
  `environmentalLiability` ← waste, `cyber` / `operatingLiability` ← retail,
  `machineBreakdown` ← production, `businessDamage` ← hospitality, `abr` /
  `tenYearLiability` ← construction. A future wording fix stays consistent
  everywhere.
- **One genuinely new block body**: food-beverage's `recall`, taken from the
  frame verbatim (nl) and translated for en.
- **Two `fire` blocks were deliberately not taken from the frame.** Both
  food-beverage and vastgoed paste **construction's** fire copy ("Tijdens werken
  … gebouwen in opbouw"), which reads wrong for a brewery or a property owner.
  Both use the generic IT-sector wording instead — the identical call made for
  horeca and retail on 2026-08-25. **Janne's frames still show the construction
  text.**
- **All four intros were authored here, not taken from the frames.** Every frame
  recycles another sector's intro, and two name the wrong sector outright:
  vastgoed's subtitle says "voor de financiële sector" and food-beverage's still
  says "voor de media- en entertainmentsector". The new intros follow the house
  pattern (`Advies in verzekeringen voor …` + a risk framing + the "Onze
  specialisten kennen … door en door" close). **These are the four blocks of copy
  worth having Janne or the client review** — everything else on the pages is
  already-approved text.
- **food-beverage was built despite its unfinished frame.** The blocks, their
  order, the toggles and the photo pairings are all unambiguous in it; only the
  intro heading was wrong, and that was being rewritten anyway. Waiting for a
  re-cut frame would have gained nothing.
- **Photo pairings are the designer's**, read directly off the frames — same
  status as the 2026-08-26 pairings. Do not "correct" them to whatever a block
  title suggests.

## Where we are — 2026-08-27 (Figma re-pulled — energie mislabel corrected)

Figma is now reachable again (remote MCP + OAuth, see `/CLAUDE.md`). Pulled with
4 read calls: one `get_metadata` on `19:6` plus three frame exports at native
resolution. `docs/assets/figma/wireframes-19-6.metadata.json` was refreshed to
this pull and is the baseline for the next diff.

- **All four sectors Janne flagged now have frames**: voeding & brouwerij
  (`1116:1129`, unchanged — the cached export is still current, not re-pulled),
  **energie** (`1121:1577`), **financiële instellingen** (`1164:1001`), **vastgoed**
  (`1170:1292`). The last three are cached in `docs/assets/figma/`.
- **`1121:1577` was mislabelled as marine on 2026-08-25** and has been renamed to
  `sector-energy-1121-1577.png`. It was a duplicate of marine with an ENERGIE
  title tab at the time, so it read as marine's frame; Janne has since rewritten
  it into a real energie design. Marine's actual frame is **`772:2497`** and is
  unchanged in both dumps — the "marine matches what is built" conclusion still
  stands, it just wasn't drawn from marine's frame. **"Energie has no design at
  all" is obsolete.**
- **A name/size diff is not sufficient.** `1121:1577` kept its name and its
  1512×4472 box while its entire body was rewritten. Compare text-node content,
  not just the frame envelope.
- **Copy problems to raise with Janne** — both new frames reuse **retail's**
  intro, vastgoed's subtitle still says "voor de financiële sector", and
  vastgoed's *brandverzekering* is construction's fire copy. Details in
  `docs/asset-manifest.md`.
- All three stay `stub: true` for now — nothing wired yet. Photos are in place for
  all of energie, financial and real-estate, and **Janne's frames show the
  pairings**, so wiring is copy + a `detail` block, no guesswork.

## Where we are — 2026-08-27 (financial + real-estate photos staged)

10 more photos arrived as two root folders (`Financiële instellingen`,
`Vastgoed`) and were filed exactly like the 2026-08-26 batch: masters into
`docs/assets/photos/sectors/{financial,real-estate}/` (gitignored), WebP q88
≤3200px into `apps/web/public/images/sectors/{financial,real-estate}/`, mapped in
`docs/asset-manifest.md`, source folders removed after a byte-for-byte check.
Web total is now ≈53 MB across 107 files.

- **Staged, not wired.** Both stay `stub: true`. Janne has since added Figma
  frames for four sectors — **voeding & brouwerij, energie, financiële
  instellingen, vastgoed** — but they have **not been pulled yet**, so there is
  no design to build against for any of the four. Pulling them is the next step;
  see "Re-pulling Figma" below.
- Two photos break the usual 3:2 block shape and should be placed against the
  frame rather than dropped into the first free slot:
  `real-estate/architect-compass-blueprints` is a 2.35:1 band, and
  `real-estate/apartment-block-facade-birds` is **portrait** (0.75) — the only
  portrait photo in any sector folder.
- Hero per folder follows the batch convention (the one wide ~2.4:1 AI-generated
  frame): `financial/glass-office-tower-facade`,
  `real-estate/empty-apartment-viewing`.

## Where we are — 2026-08-26 (sector photos delivered)

20 photos arrived as four folders in the repo root (Energie, Horeca, Retail,
Voeding & Brouwerij) and were filed per `/CLAUDE.md`: masters into
`docs/assets/photos/sectors/<slug>/` (gitignored), WebP q88 ≤3200px wide into
`apps/web/public/images/sectors/<slug>/`, all mapped in `docs/asset-manifest.md`.
Web total is now ≈49 MB across 97 files. The source folders were removed from the
repo root once the masters were verified copied.

Delivered names are stock-library ids, so each was renamed to a descriptive slug
matching the existing folders. In every folder the one wide `openart-*` frame
(~2.4:1) is the hero and the 3:2 AdobeStock frames are the blocks.

- **hospitality** and **retail** are fully wired — hero plus one photo per block,
  and `ImagePlaceholder` no longer appears on either page. **The designer set the
  pairings** (2026-08-26); an initial guess of mine matched photos to whatever the
  block title suggested and was wrong on six of eight. Only the "CLOSED" sign on
  horeca's *bedrijfsschade* survived. The pairings are intentional, so treat them
  as fixed rather than re-deriving them from the copy.
- **food-beverage** and **energy** are staged but deliberately **not wired**.
  food-beverage still has no usable Figma frame (its heading names the wrong
  sector) and energy has no design at all, so both stay `stub: true`. Lighting
  either up is now only a `detail` block + `SectorDetail.<key>` copy away — the
  photos are already in place.

## Where we are — 2026-08-26 (jobs modal, generated API client, legal + cookies)

Lint, typecheck and build all clean. Backend: 43 tests.

### Job applications — a modal, not a page

Per Janne's update, "Solliciteer hier" opens the application form **in place**;
there is no `/jobs/apply` route. Three entry points (a vacancy, the new
spontaneous band, the "Over ons" CTA) share one modal, so `JobsContent` owns the
state and `JobsList` / `JobsSpontaneous` / `JobsAbout` just call `onApply`.

- Built on the native `<dialog>` + `showModal()`: focus trap, Escape and an
  inert background come for free and are easy to get wrong by hand.
- **The vacancy field is a `<select>`, not the free-text box the frame draws.**
  The list already exists in `config/jobs.ts`, and storing the English key keeps
  it language-neutral and groupable in the admin — same call as the claim form's
  sector field.
- New **`JobsSpontaneous`** navy band (Janne's `1086:800`–`1086:803`), which is
  what made the Jobs frame 318px taller.
- The per-vacancy `mailto:` apply links are **gone** — applications now POST to
  the API, land in the admin, and notify `hr@`. `JobsAbout`'s prose link to
  hr@ stays a mailto, which is right for an address shown in a sentence.
- Backend: `POST /applications` + admin list/detail/PATCH, filterable by
  `vacancy_key`. A spontaneous application stores the sentinel `"spontaneous"`,
  not null — `vacancy_key` is a GSI partition key and DynamoDB drops rows that
  lack it, so those applications would vanish from the index.
- **The CV field is disabled** until S3 uploads exist, like the other attachment
  fields, and the note beside it says where to send a CV meanwhile.

### `packages/api-client` — types generated from OpenAPI

`pnpm api-types` regenerates `src/schema.d.ts` from a running API;
`src/index.ts` re-exports friendly names. `lib/api/submissions.ts` and
`lib/api/admin.ts` now import those instead of hand-written duplicates.

The schema is **committed** on purpose — the web build must never require the API
to be up. Regenerate it alongside any backend DTO change. It earned its keep
immediately: switching over surfaced that `internal_note` is optional in the
schema but was typed `string | null` in the admin screens.

### Legal pages + cookie banner

`/privacy`, `/cookies`, `/disclaimer` and `/mifid` now exist. **All four were
dead links in the footer on every page**, and `/privacy` was also linked from the
consent checkbox on the claim, contact and newsletter forms — the box people tick
to consent to data processing pointed at a 404, while the forms now genuinely
store personal data.

**The legal text is the company's own, imported verbatim** from the live
WordPress site — `/privacy-policy/`, `/cookiebeleid/` and `/mifid/` all exist
there with lawyer-approved wording, so nothing was drafted. Sections follow those
pages' own structure (privacy 9, cookies 7; MiFID is one continuous document).
Stored as blocks (`{t: "p" | "li", v}`) because the sources mix prose with long
bullet lists — the privacy notice's data-category list alone runs to dozens of
items, rendered as real `<ul>`s.

**Dutch only, as on the live site**, so the `Legal` namespace was removed from
`en.json` and every locale falls back to nl — the same call the News articles
make. Translating it is the client's translator's job.

Three things still need the client:

1. **`/disclaimer` has no live equivalent** and is still a placeholder with a
   visible "not final" notice. Janne's footer lists it, so either she supplies
   one or the link should go.
2. **The imported cookie policy describes the old WordPress site** — functional,
   preference, analytical and tracking cookies. The new site currently sets
   *none* of those, so the text overstates what we do. Needs a pass once the real
   cookie set is known.
3. **The addresses disagree.** The live privacy page says *Gistelsesteenweg 300*;
   Janne's footer says *Gistelse Steenweg 302 / 0001*. One is out of date, and it
   is the address on a legal notice — worth confirming.

`CookieBanner` is mounted site-wide: accept-all, reject-all (equally prominent —
a buried reject is what regulators object to) and per-category preferences.
Consent goes to localStorage with a timestamp and a `CONSENT_VERSION`; bumping
the version re-asks rather than silently carrying an old choice forward. Read via
`useSyncExternalStore`, so there is no flash for someone who already decided and
a choice in one tab settles the others. Nothing is gated on it yet — the site
loads no analytics, and the /tools YouTube embeds already use youtube-nocookie.

## Where we are — 2026-08-25 (horeca + retail sectors from Janne's update)

Two of the nine stub sectors are now real pages, built from Janne's new Figma
frames: **`hospitality`** (horeca, `1111:816`) and **`retail`** (`1114:863`).
Same pattern as `construction` — structure in `config/sectors.ts`, copy under
`SectorDetail.<key>` in nl + en, other 5 locales fall back to nl. Lint + build
clean; the build still prerenders 16 sectors × 7 locales × 2 audiences.

- **No photos yet.** Janne has not delivered the images for the new sectors, so
  every block renders `ImagePlaceholder`. `SectorBlock.image` and
  `SectorDetail.heroImage` are now **optional** (`SectorHero`'s `src` already
  was), and `SectorBlocks` falls back to a placeholder the same way the stub
  pages do. Adding a photo is one line per image in `config/sectors.ts`.
- **Most block copy is reused, deliberately.** These are generic insurance
  descriptions that legitimately repeat across sectors, so `fire`,
  `operatingLiability`, `businessDamage` and `cyber` reuse the already-approved
  bodies from the IT / logistics / production sectors rather than being retyped.
  A future wording fix then stays consistent everywhere.
- **One exception.** Janne's horeca and retail frames both paste **construction's**
  fire copy ("Tijdens werken … gebouwen in opbouw"), which reads wrong for a
  restaurant or shop. Both were built with the **generic** IT-sector fire wording
  instead. Tell Janne — her frames still show the construction text.
- Genuinely new copy, taken from the frames verbatim: both intros, horeca's
  **arbeidsongevallen** block, retail's **objectieve aansprakelijkheid** block.
  Toggle bodies stay placeholder (the frames only show collapsed labels), as with
  every other sector.
- **`marine` confirmed unchanged** — the new frame matches what is already built.
- **`food-beverage` deliberately left as a stub** — that frame is unfinished (its
  heading names the media & entertainment sector and its intro is construction's).
  See `docs/asset-manifest.md`.

**Re-pulling Figma:** connect via the remote server, not the old Dev Mode one —
see `/CLAUDE.md` for the setup and the read rate limit (a Starter allowance is 6
read calls a *month*, so plan the pull before starting it).
`get_metadata` on board `19:6` now exceeds the MCP tool's
token cap and lands in a file instead. Diff it against
`docs/assets/figma/wireframes-19-6.metadata.json` with a script rather than
reading it into context — that is how the 2026-08-25 changes were found. Frame
exports are cached in `docs/assets/figma/` at native resolution, so implementing
from them needs no Figma connection at all.

## Where we are — 2026-07-14 (Sector base pages + mobile navigation)
- **All 16 sectors now reachable** — the 9 without a wireframe (services, financial,
  non-profit, real-estate, hospitality, food-beverage, energy, retail, self-employed)
  render a shared **stub skeleton** instead of 404-ing (they were breaking the nav-panel
  links). Per Janne's brief: hero with the sector title, a lorem-ipsum intro, and the
  alternating **blue/white section** structure, all using `ImagePlaceholder`
  ("Afbeelding volgt") since she's still sourcing photos + picking which insurances fit.
  - Driven by a new `stub?: boolean` on `Sector` (`config/sectors.ts`). The page renders
    `detail` sectors in full (unchanged) and `stub` sectors via `SectorStubBlocks`
    (2 alternating bands) + `SectorIntro`. `SectorHero` now takes an **optional** `src`
    and falls back to a navy placeholder band behind the same title tab.
  - Copy is **one shared `SectorStub` namespace** (nl + en, others fall back to nl) —
    lorem ipsum, NOT 9 fabricated per-sector blocks. **Light a sector up for real** by
    removing `stub`, adding a `detail` + `SectorDetail.<key>` block (same pattern as the
    7 built sectors), and staging photos.
  - Build now prerenders all 16 sectors × 7 locales × 2 audiences (224 paths; the
    `personal` ones stay 404 by design). lint + build clean.
- **Mobile navigation built** (`Header.tsx`) — below `lg` there was previously **no menu
  at all**. Matches the "Navigatie mobile" frame Janne exported (now in
  `docs/wireframes/Navigatie mobile.jpg` + `Home - Mobile.png`): a hamburger opens a
  **full-screen drawer** — white top bar (logo + Ondernemer/Wonen & Leven toggle + ✕)
  over a **navy panel** with large primary rows **Sectoren** (expands to the sectors
  list, business only) and **Alle verzekeringen** (expands to the audience's insurance
  categories) as grid-rows accordions, then **Digitale tools**, **Contact** + a
  **Schadeaangifte** pill, smaller secondary links **Over ons / Jobs / Nieuws ›**, and
  the **NL** locale switcher (new `tone="light"` variant) at the bottom.
  - The audience toggle is now visible on phones (was `hidden md:flex`); the desktop
    hover overlay is gated to `lg` so a touch tap can't flash it. Body scroll locks while
    open; Escape + any drawer link closes it (every link has `onClick={closeMobile}`).
    Top-bar logo/gaps step down on phones so it fits a 320px bar.
- ⚠️ **Not yet visually verified at mobile width** — build/lint pass, but confirm the
  drawer against the frame in a real narrow viewport (esp. the expand accordions).

## Where we are — 2026-07-13 (Sector detail — Bouw)
- **First sector detail page built**: `/{locale}/business/sectors/construction` (Bouw),
  1:1 with the wireframe (`docs/wireframes/Sector-6.jpg`). Three components in
  `components/sectors/`: `SectorHero` (full-bleed photo + centered white pill title
  straddling the bottom edge), `SectorIntro` (book heading + lead paragraph +
  "Contacteer ons" → `/contact`), and `SectorBlocks` (**client** — the alternating
  image/text blocks, grouped two-per-band alternating sky/white, each with the
  wireframe's collapsible toggles animated via the same grid-rows `0fr↔1fr` as Jobs).
- **Content split follows the site convention**: language-neutral *structure* (block
  order, photo, image side, toggle keys) lives in **`config/sectors.ts`** under a new
  `detail?: SectorDetail` on each `Sector`; all Dutch/EN *copy* lives under the new
  **`SectorDetail.<key>`** translation namespace. Only `construction` has `detail` so
  far — the other 15 sectors are still label-only (their `/…/sectors/{slug}` 404s).
  Add a `detail` + `SectorDetail.<key>` block to light up the next sector.
- **Photos already staged**: `public/images/sectors/construction/` (hero
  `workers-scaffolding-building-facade`, ABR `worker-drilling-wooden-plank`, tienjarige
  `architect-couple-house-tablet`, brand `rainy-construction-site-cranes`, machinebreuk
  `excavator-construction-site`) map 1:1 to the wireframe. Other sector folders are
  pre-staged too (environment, it, logistics, marine, media-events, production).
- **Copy provenance**: hero pill (`Sectors.construction`), the intro heading + lead,
  and every block title + body are the wireframe's real Dutch text. ⚠️ The **toggle
  bodies are placeholder** — the wireframe only shows the collapsed labels — so
  **have Janne/the client confirm** them before launch (same status as the Jobs copy).
  Authored **nl + en**; the other 5 locales fall back to nl via `request.ts` (verified:
  `/de/business/sectors/construction` shows the Dutch copy under German chrome).
- **Routing note (Next 16 quirk):** the route is `app/[locale]/[audience]/sectors/[slug]`,
  guarded to `audience === "business"` + a sector with `detail`, else `notFound()`.
  `generateStaticParams` must **not** filter the audience — returning `[]` for the
  `personal` parent-combos makes Next drop static generation for the *entire* route
  (business included). So it emits the construction slug for every audience; the
  `personal` ones prerender as 404s (correct behavior, 7 harmless 404 pages). Build
  prerenders 7 real business pages + 7 personal 404s; lint + build clean.
- **Still open**: the **SECTOREN index** (`/{audience}/sectors`, the nav link) is a
  separate page and still 404s — not built here. The remaining 15 sector detail pages
  reuse this exact template + config/translation pattern.

## Where we are — 2026-07-13 (Nieuws)
- **Nieuws** (`/{locale}/news`, audience-agnostic) built: `NewsHero` (reuses `PageHero`)
  + `NewsList` — a **search box + tag-filter over a uniform arch-card grid** (all cards
  equal size; no featured block; cards are photo → title → "lees meer", no date/category
  line, per the Figma). Controls match the frame 1:1: a **right-aligned** row sharing one
  navy underline — an underlined magnifier search on the left, pill filters on the right;
  the selected pill is an outlined white pill, the rest solid navy (so "Alle artikels"
  reads selected on load). Real tags from the frame live in **`NEWS_TAGS`** (`insights` →
  Insights, `news-updates` → Nieuws & updates, `tips-advice` → Tips & advies); a chip only
  shows if an article uses that tag, so tagging a new article surfaces it. Search matches
  title + excerpt. `NewsList` is a **client component** for that interactivity (still
  reads `getArticles()` + the merged messages). Plus **article detail** pages at
  `/{locale}/news/{slug}` (back-link, category·date, title, 16:9 cover, body paragraphs).
  Wires up the previously-dead `/news` link in the header, footer and home `NewsTeaser`.
- ⚠️ **Placeholder content, no backend.** Decided (with Janne) to build frontend-first;
  she wants to eventually **log in and author news from within the site** (an in-site
  admin CMS — fits the planned `apps/api` + DB). So all reads go through a single data
  layer, **`config/news.ts`** (`getArticles()` / `getArticleBySlug()`): swap those two
  functions for the real API/CMS fetch and no page component changes. `Article` = stable
  data only (English `slug` = key + URL segment, `image`, ISO `date`, `category` key).
- **Article content is Dutch-only** — the live site's news is NL-only, so the
  `News.articles.<slug>` title/excerpt/body live **only in `nl.json`** and every other
  locale falls back to Dutch via `request.ts` (verified: `/en/news/*` shows the Dutch
  title under English chrome). Do **not** author en/fr/… article copy. The page *chrome*
  (`News.title`/`eyebrow`/`intro`/`readMore`/`backToNews`/`empty`/`categories`) is still
  translated per locale — currently authored nl + en, other 5 fall back to nl.
- **4 placeholder articles** wired to the 4 pre-staged `images/news/` photos
  (bw6-explained, ready-for-the-future, self-employed-on-the-road, holiday-home-abroad).
  Dates locale-formatted via next-intl `useFormatter`/`getFormatter`. Build prerenders
  all 7 locales × 4 slugs (28 detail pages). **Placeholder copy — have Janne/client
  confirm before launch** (esp. the BW6 legal specifics).
- Hero uses `news/client-handover-brochure-reception` (Janne's pick) with
  `offsetForCard={false}`. That photo was `bw6-explained`'s cover, so that article moved
  to `home/signing-document-pen` (contract-signing) to avoid a duplicate on the page.
  Home `NewsTeaser` left untouched (its own sample copy → links now resolve); could later
  point it at `getArticles()`.
- Search + tag filter done (client-side over the placeholder set). Not built yet:
  **pagination** (fine for 4 articles; add when the list grows) and the real admin
  backend. Empty-state (`News.empty`) + no-results (`News.noResults`) copy in place.

## Where we are — 2026-07-13 (Jobs)
- **Jobs** (`/{locale}/jobs`, audience-agnostic) built: `JobsHero` (reuses `PageHero`,
  eyebrow "Jobs" + title "Op zoek naar een nieuwe job?"), `JobsList` (the wireframe's
  centred **JOIN OUR TEAM** heading — no count — + an accordion of the open vacancies:
  header row shows title + location · contract, expands a sky-soft panel with the
  wireframe's own section labels **Functieomschrijving** (intro) / **Verantwoordelijkheden**
  / **Vereiste kwalificaties** / **Wij bieden** and a **"Solliciteer hier"** button), and
  `JobsAbout` (the wireframe's **"Over ons"** block: two alternating image+text rows,
  two paragraphs + a "Solliciteer hier" button). Global `CtaBand` + `Footer` from layout.
- **Page chrome text comes from the wireframe**; only the vacancy *details* (intro +
  bullet lists) are converted from the live site.
- **Vacancies live in `config/jobs.ts`** (English `key` + `contactEmail`/`contactPhone`
  only); all copy is under the `Jobs.vacancies.<key>` namespace, bullet lists read via
  `t.raw`. Seeded with **all 6 live postings** scraped from dhondt-insurance.com
  (accountmanager BOAR, dossierbeheerder schade, administratief bediende, interne sales,
  beheerder productie KMO, verzekeringsadviseur leven). The live postings use varying
  section headings; all are shown under the wireframe's 4 shared labels above.
  Authored **nl + en**; the other 5 locales fall back to nl via `request.ts`.
- ⚠️ **Apply is pre-backend**: the vacancy "Solliciteer" buttons and the spontaneous-
  application CTA are `mailto:` links to each posting's contact (the live site posts to
  `/solliciteren-bij-dhondt-insurance/`). Swap for a real `/jobs/apply` form once
  `apps/api` exists.
- Photos (`images/jobs/`): `open-plan-office-workspace` (hero — `JobsHero` sets
  `offsetForCard={false}` so the right-hand subject isn't cropped), `team-working-office-desk`
  + `colleagues-collaborating-laptop` (the two "Over ons" rows).
- **Design polish (1:1 with the Figma Jobs frame):** vacancy detail uses the wireframe's
  own labels (Functieomschrijving / Verantwoordelijkheden / Vereiste kwalificaties / Wij
  bieden) with the book-marked title, a `TYPE AANSTELLING: …` meta line, and the lists
  indented to the **title-text outline** (the book icon has nothing beneath it). Body copy
  uses a new **`--color-brand-slate` #3a4a75** token (lighter/bluer than `brand-ink`, per the
  wireframe — provisional) at `leading-snug`. The accordion animates open/closed via a
  grid-rows `0fr↔1fr` transition (`motion-reduce` falls back to instant). "Over ons" photos
  use the site's standard `aspect-square max-w-md` side-photo box.
- A few scraped fields came back part-anglicised by the fetcher and were hand-cleaned to
  Dutch; **have Janne/the client confirm the vacancy copy** before launch (esp. the
  intros I added where the live post had none).

## Where we are — 2026-07-10
- **Digitale tools** (`/{locale}/tools`, audience-agnostic) built: `ToolsHero` (reuses
  `PageHero`) and `ToolsGrid` (5 tools, 3-then-2, logo over a rule + copy + "Meer info").
  Tool list lives in `config/tools.ts`. `Tools` namespace authored in nl + en; the other
  5 locales fall back to nl via `request.ts` until translated.
  "Meer info" links out to the live tools (mobility.dkpv.be, mobiss.be, building.dkpv.be,
  toecan.com, mybroker.be) — new tab, `rel="noopener"`.
  `ToolVideos` sky band under the grid: YouTube embeds for Mobility + Mobiss (logo above,
  title below), driven by `videos: { nl, fr }` on `config/tools.ts`. Served from
  **youtube-nocookie.com** — no consent banner exists yet, so the plain youtube.com embed
  would drop tracking cookies on page load.
  The videos are **spoken** in a language, so they deliberately do *not* use the nl
  fallback: a locale with no recording gets no video, and when no tool has one the band is
  omitted entirely. Verified across all 7 locales — nl/fr show two videos, **en** shows
  Mobiss only (centred, one column), de/ro/pl/es show no band. Drop an id into `videos` to
  light a locale up.
- ⚠️ **fr video captions fall back to Dutch.** `fr.json` has no `Tools` namespace, so the
  French page shows French videos under the Dutch heading "Onze tools in beeld" / "Zo werkt
  Mobility". Needs `Tools.videosEyebrow` + `Tools.videos.*` in `fr.json` (per convention,
  fr is the translator's to author — not machine-filled here).
- Section heading + video titles are **placeholder copy** (the sketch only said "titel
  video") — have Janne/the client confirm before launch.
- **`PageHero` height raised site-wide** to the wireframe's 35vw (`max-h-760px`, was
  31vw / `max-h-500px`). The old cap starved every hero on a wide monitor: the box keeps
  widening while its height stays pinned, so the 2.33:1 photos were cropped to a band of
  heads (48% of the photo at 1893px, 38% at 2560px). Affects Over ons, Aanpak, Contact,
  Tools. All four stay width-limited under `object-cover`, so nothing gained zoom.

## Where we are — 2026-07-09
- **Contact** (`/{locale}/contact`, audience-agnostic) built: `ContactHero` (photo +
  white arch panel), `ContactForm` (phone/mail sidebar + 2-col underlined fields,
  message, attachments, privacy consent with linked policy, reCAPTCHA note — **UI-only,
  submit is a no-op until `apps/api` exists**), and `ContactOffices` (Brugge, Moeskroen,
  Warsaw on the sky band). `Contact` namespace added to all 7 locales. Verified with a
  headless-Edge screenshot against the wireframe.

## Where we are — 2026-07-08
- **Home page** (`/{locale}/{audience}`) built to closely match Janne's wireframes
  for **both** audiences (business + personal), verified against the wireframe crops.
- **Verzekeringen overview** (`/{locale}/{audience}/insurances`) built: symmetric hero
  (`InsurancesHero`), reused `InsuranceGrid` (no header, middle-row tint), and the
  `TransportPackage` feature block. Note: personal reuses the business grid/hero for
  now — swap to personal categories/photos later.
- **Aanpak** (`/{locale}/approach`, audience-agnostic — no sector bar) built:
  `ApproachHero` (photo + white arch panel with title/subheading/intro) and
  `ApproachSteps` (Onze werkwijze intro + office photo, 3 numbered steps).
- **Top bar** done, plus the light-blue **sector sub-nav** bar (business only).
- **Real photos** wired into the Home page via `next/image` (`Photo` component);
  originals optimized to WebP (q88, ≤3200px).
- Palette sampled from the wireframes (provisional — pending Figma tokens).
- i18n: **all 7 locales complete** (127 keys each). nl + en authored; fr/de/ro/pl/es
  are a machine-translated first pass (2026-07-08) — usable, but have a native speaker
  review fr/de/ro/pl/es before launch. The nl-fallback in `request.ts` stays as a
  safety net for any future keys. Decision: translations stay in JSON files (fast,
  simple, easy to edit) — no external/remote translation service for now.

## Structure
- **Layout**: `Header`, `SectorNav` (business), `CtaBand` (photo overlay), `Footer`,
  `Logo`, `LocaleSwitcher`.
- **UI**: `Photo`, `ImagePlaceholder`, `SectionHeading`, `BookMark`, `Container`,
  `ButtonLink`, `imageMasks` (arch corner presets — only the arch corner rounds).
- **Home sections**: `Hero`, `WhySection`, `Pillars`, `PersonalInsurancesCarousel`,
  `PromoBanner`, `InsuranceGrid`, `JobsTeaser`, `NewsTeaser`.
- **Config**: `audiences`, `insurances` (11 business + 6 personal), `sectors` (16),
  `tools` (5), `leadership`.

## Done so far
- Pages: **Home** (business + personal), **Verzekeringen** overview, **Aanpak**,
  **Contact**, **Over ons**, **Digitale tools**, **Jobs**, **Nieuws** (index + detail).
- **Header** + sector sub-nav bar. Global **CtaBand** + **Footer**.
- **All 7 locales complete** (140/140 keys).

## Open items / next steps
- [ ] **Mobility en/de/… videos**: only Mobiss has an `en` recording, so `/en/tools` shows a
      single centred video. Add a Mobility `en` id (and any other locale) to
      `config/tools.ts` when recordings exist.
- [x] **Nieuws** — index + article detail built (placeholder NL-only articles, backend deferred).
- [ ] **Book icon**: now uses the designer's real SVG (`BookMark`). ✅ done — just noting.
- [ ] **Review fr/de/ro/pl/es**: machine-translated first pass — native review before launch.
- [ ] **Duplicate photo**: `impakt-20250527-2` used on Home (Waarom + news card) AND
      Aanpak method image; `impakt-20250527-16` on Home banners + Aanpak hero. Vary if wanted.
- [ ] **Personal page**: full review (only the business page has been reviewed).
- [~] **Sector detail** `/business/sectors/{slug}` — template built; **7 of 16 done**:
      Bouw (`construction`), Logistiek & transport (`logistics`), Productie
      (`production`), Marine (`marine`), IT & Technologie (`it`), Milieu & Recyclage
      (`waste`), Media & Event (`media`). **All sectors with a wireframe are now done**
      (`Sector.jpg` + `Sector-1..6`). The remaining **9 sectors** (services, financial,
      nonprofit, realEstate, hospitality, food, energy, retail, selfEmployed) now render
      the shared **`stub` base skeleton** (see 2026-07-14) — reachable, lorem-ipsum copy,
      placeholder images — pending Janne's wireframes/photos/insurance picks. ⚠️ **`waste` reuses
      photos from construction/logistics** (only 2 environment photos staged — hero +
      block 1); ask Janne for dedicated environment/recycling shots. Also the
      **SECTOREN index** `/{audience}/sectors` still 404s (not built). NB: some
      wireframes reuse placeholder copy from other sectors (Productie's *Recall* body
      was Marine's *Overige* text; several intros repeat the Bouw lead) — those were
      rewritten to fit the sector. **All toggle bodies are placeholder** — confirm with
      Janne before launch.
- [ ] **Insurance detail** `/{audience}/insurances/{slug}` — links exist but pages
      404 (template not built).
- [ ] **Remaining pages**: Nieuws **search/pagination/filter** + real admin backend
      (index + detail done), Jobs **detail/application page** (base list done),
      Schadeaangifte, legal pages.
- [ ] **Forms** (claim, contact, job application, newsletter) — not wired.
- [ ] **`apps/api`** (FastAPI) — not scaffolded.
- [ ] **Figma Dev Mode MCP** — connect for exact tokens + asset export (see `/CLAUDE.md`).

## Incoming from the designer (Janne) — 2026-07-08
- **Home, large group photo → video loop.** The big group photo on the home page
  will be replaced by a near-finished **video loop** she'll share. Confirm *which*
  photo (hero vs CTA band). When the file arrives: swap the `Photo` for a
  `<video autoPlay muted loop playsInline>` (poster = current image) — keep the same
  masked container so layout is unchanged.
- **Over ons, management section.** Remove **Geert**, so the directie becomes
  **4 portraits side by side, with Leen first**. She's still adjusting; build the
  About page's team section for 4 (Leen, then the rest), not 5.
- Detail/other pages: she's fine leaving them for a later date.

## Run / verify (Windows · pnpm)
- From repo root: `pnpm dev` · `pnpm build` · `pnpm lint`.
- Visual check used headless Edge: `msedge --headless=new --screenshot=out.png <url>`.

## Cross-device continuity
- **In git (travels):** all code, translations, `/CLAUDE.md`, docs, and the optimized
  `apps/web/public/images/` (~36 MB). After `git pull` the app runs with all images.
- **Not in git:** `docs/assets/photos/` — the full-res masters (~743 MB, gitignored).
  Only needed to re-crop/re-export at higher res; keep the designer's original ZIP in
  cloud/email for that. Nothing else needs to be carried between devices.
- Machine-local Claude memory and the scratchpad do **not** sync — durable notes go
  here or in `/CLAUDE.md`.
