# Image asset manifest

Maps each **originally delivered** filename (zip `Fotomateriaal_Webdesign_DI_2026`,
organised by Dutch page name) to:
- **Web** — optimised WebP served by the site, in `apps/web/public/images/` (committed).
- **Master** — the untouched full-res original, in `docs/assets/photos/` (gitignored;
  kept locally for quality / future re-export).

Folders were renamed to the site's English slugs and filenames slugified. When a new
batch of photos arrives, match delivered names against the last column to see what they replace.

Web total ≈ 76 MB · 156 files · WebP q88, max 3200px wide. Masters are the
untouched full-res originals; their total is device-dependent (gitignored, so a
machine only holds the batches it received) and is not tracked here.

## Design reference (Figma wireframes)

Cached exports of the designer's Figma wireframes, kept in `docs/assets/figma/` (committed) so we
don't have to re-pull them from the Figma MCP. Source: **DHONDT** file,
`https://www.figma.com/design/YxTbwdKdSjx7A1lbSCQnZM/DHONDT?node-id=19-6` · fileKey
`YxTbwdKdSjx7A1lbSCQnZM`.

| File | What it is | Figma node |
|---|---|---|
| `figma/wireframes-19-6.png` | Full wireframe board (all page mockups) | `19:6` |
| `figma/wireframes-19-6-hero-media.png` | Business hero media (team @ container terminal) | `475:2422` |
| `figma/wireframes-19-6-footer.png` | Footer group | `750:487` |
| `figma/wireframes-19-6.metadata.json` | Raw `get_metadata` dump — every node's id/name/type/x/y/w/h | board `19:6` |

Key node IDs: business page frame `475:2362`; footer `750:487`; hero media `475:2422`.

### 2026-08-25 batch — Janne's update

Pulled at **native resolution** (no downscaling), so the copy is legible and these
can be implemented from without going back to Figma. Diffed against the July
metadata dump: 8 frames added, `Jobs` grew 4592 → 4910px, nothing removed.

| File | What it is | Figma node | Status in code |
|---|---|---|---|
| `figma/application-form-1090-1415.png` | **Solliciteren** — the job application form, as a **modal** | `1090:1415` | ⬜ not built (backend step 5) |
| `figma/jobs-766-106.png` | **Jobs** page, re-exported after Janne's edit | `766:106` | ⚠️ built, but the design changed |
| `figma/sector-hospitality-1111-816.png` | Sector detail — **horeca** | `1111:816` | ✅ built, photos wired 2026-08-26 |
| `figma/sector-retail-1114-863.png` | Sector detail — **retail** | `1114:863` | ✅ built, photos wired 2026-08-26 |
| `figma/sector-food-beverage-1116-1129.png` | Sector detail — **voeding & brouwerij** | `1116:1129` | ✅ built + photos wired 2026-08-27, despite the unfinished frame (see below) |
| ~~`figma/sector-marine-1121-1577.png`~~ | ❌ **mislabelled — deleted 2026-08-27.** `1121:1577` was never marine's frame; see the 2026-08-27 batch below | `1121:1577` | superseded by `sector-energy-1121-1577.png` |

Also added in Figma but **already held** as JPGs in `docs/wireframes/`:
`Home - Mobile` (`938:745`), `Navigatie mobile` (`949:1407`). The 8th added frame,
`PDF to Figma – Branding` (`1090:1080`, 184×56), is a plugin artifact — ignore it.

**The application form is a modal, not a page.** Clicking "Solliciteer hier" on
the Jobs page opens it in place — no navigation, no `/jobs/apply` route. Its
frame is 1370×853 (wide and short, unlike the 1512-wide full-page frames), which
is the giveaway. The Jobs page growing by 318px is the matching change: Janne
added the spontaneous-application block (`solliciteer spontaan`, `1086:803`).

The application form confirms the fields to build: Voornaam\*, Achternaam\*,
E-mailadres\*, Telefoonnummer\*, Straat & nr\*, Postcode\*, Plaats\*, Hoogst
behaalde diploma\*, Beschikbaar vanaf, "Voor welke vacature solliciteert u?", a
motivation textarea, "cv invoegen", and a "sollicitatie indienen" button — with
**`hr@dhondt-insurance.com`** as the contact, matching `APPLICATIONS_INBOX`.

**Re-pulling:** `get_metadata` on board `19:6` now exceeds the tool's token cap,
so it lands in a file — diff it against this cached JSON rather than reading it
into context. See `docs/progress.md` for the method.

### 2026-08-27 batch — energie, financiële instellingen, vastgoed

Pulled at native resolution. `wireframes-19-6.metadata.json` was **refreshed to
this pull**, so it is now the baseline for the next diff. Against the 2026-08-25
dump: 2 frames added, none removed, no top-level frame resized — but one frame
was **rewritten in place**, which a size/name diff alone does not catch.

| File | What it is | Figma node | Status in code |
|---|---|---|---|
| `figma/sector-financial-1164-1001.png` | Sector detail — **financiële instellingen** | `1164:1001` | ✅ built + photos wired 2026-08-27 |
| `figma/sector-real-estate-1170-1292.png` | Sector detail — **vastgoed** | `1170:1292` | ✅ built + photos wired 2026-08-27 |
| `figma/sector-energy-1121-1577.png` | Sector detail — **energie** | `1121:1577` | ✅ built + photos wired 2026-08-27 |

#### ⚠️ `1121:1577` is the **energie** frame, not marine — the 2026-08-25 label was wrong

On 2026-08-25 this frame carried the title tab **ENERGIE** but marine's body
(subtitle "voor de maritieme sector", a *binnenvaart* block, the bollard photo),
because Janne had duplicated marine as the starting point and not yet rewritten
it. It was cached as `sector-marine-1121-1577.png` and read as "marine, unchanged".

Marine's real frame is **`772:2497`**, which is byte-for-byte unchanged across
both dumps — so *"marine matches what is built"* still holds, but it was never
evidence from marine's frame. There is **no cached export of `772:2497`**; pull one
if marine ever needs re-checking.

As of this pull `1121:1577` is a genuine energie design: subtitle "voor de
energiesector", blocks *milieuaansprakelijkheid* / *machinebreuk* / *brand*, and
the cooling-tower and offshore-wind photos from the 2026-08-26 batch. **Energie
therefore has a design now** — the earlier "no design at all" note is obsolete.

#### ⚠️ Recycled copy in both new frames — tell Janne

Same class of problem as horeca/retail pasting construction's fire copy:

- **Both** `1164:1001` and `1170:1292` use **retail's** intro verbatim ("Als
  winkelier draait alles om uw voorraad en uw klanten…"), which reads wrong for a
  bank and for a property owner.
- **`1170:1292` (vastgoed) has the wrong subtitle**: it reads "ADVIES IN
  VERZEKERINGEN — **voor de financiële sector**", carried over from the financial
  frame it was duplicated from.
- `1170:1292`'s *brandverzekering* block is **construction's** fire copy ("Tijdens
  werken … gebouwen in opbouw").

Build these the way horeca/retail were: take the genuinely new copy verbatim, and
substitute the generic wording for the recycled blocks rather than shipping the
frame's text as-is.

#### Janne set the photo pairings herself

Both new frames render the photos staged from the 2026-08-27 delivery, so the
hero/block pairings are already decided — treat them as fixed, exactly as with
the 2026-08-26 batch. Visible in the frames: financial's hero is
`glass-office-tower-facade` with `advisor-meeting-couple` on
*beroepsaansprakelijkheid*; vastgoed's hero is `empty-apartment-viewing` with the
portrait `apartment-block-facade-birds` on *brandverzekering* — which answers the
"what is the portrait photo for?" question from that batch.

### 2026-09-17 batch — sector intros rewritten, 3 new sector frames

`wireframes-19-6.metadata.json` was **refreshed to this pull** (new diff baseline).
Against the 2026-08-27 dump: 3 frames added, none removed. The intro paragraphs of
12 existing sector frames were rewritten (the recycled retail/construction intros
flagged above are gone — each sector now has its own); block copy is unchanged.
Also: the personal home's insurance grid is titled "alle verzekeringen", and the
contact page's Moeskroen/Warschau offices gained a "Meer info" link (target unknown,
not built). Construction (`770:1267`) still repeats one placeholder paragraph twice.

The three new frames are screenshots (723–804px wide), not native resolution —
enough to read pairings, not to measure from.

| File | What it is | Figma node | Status in code |
|---|---|---|---|
| `figma/sector-services-1185-2228.png` | Sector detail — **diensten** | `1185:2228` | ✅ built + photos wired 2026-09-17 |
| `figma/sector-self-employed-1185-1617.png` | Sector detail — **zelfstandigen** | `1185:1617` | ✅ built + photos wired 2026-09-17 |
| `figma/sector-non-profit-1185-1934.png` | Sector detail — **non-profit** | `1185:1934` | ✅ built + photos wired 2026-09-17 |

### 2026-09-25 batch — Wonen & Leven insurance pages

`wireframes-19-6.metadata.json` was **refreshed to this pull** (new diff baseline).
Against the 2026-09-17 dump: 7 frames added, none removed or resized. All share one
template, so only the Auto frame was exported (native resolution). Their photo
layers are all still named `AdobeStock_1218414892 1` (duplicated from construction),
so the photos were paired by what they show.

| Frame (Figma name) | What it is | Figma node | Status in code |
|---|---|---|---|
| `Brand` | **brand** → `fire` | `1232:1159` | ✅ built 2026-09-25 |
| `Auto` — cached as `figma/insurance-car-1232-1502.png` | **auto** → `car` | `1232:1502` | ✅ built 2026-09-25 |
| `Kunst` | **kunst** → `art` | `1232:1702` | ✅ built 2026-09-25 |
| `Sport & event` | **sport & event** → `sportEvent` | `1232:1902` | ⚠️ built with the lorem intro, because the frame repeats brand's copy |
| `Pleziervaartuigen` | **pleziervaartuigen** → `pleasureBoats` | `1249:2272` | ✅ built 2026-09-25 |
| `Kunst` (misnamed) | **familiale** → `family`. The layer is named "Kunst", but its content is familiale. | `1249:2672` | ✅ built 2026-09-25 |
| `Aansprakelijkheid` | copy of another frame, according to the user. Not looked at. | `1257:1435` | ⬜ skipped — deleted from Figma by 2026-09-28 |

### 2026-09-28 batch — business insurance pages (aansprakelijkheid, goederen)

`wireframes-19-6.metadata.json` was **refreshed to this pull** (new diff baseline).
Against the 2026-09-25 dump: 2 frames added, the skipped `1257:1435` removed, and
`1249:2672` renamed from "Kunst" to "Familiale". Both new frames are named
"Verzekering" and share one template. Janne says the other business insurances
will follow the same format.

| File | What it is | Figma node | Status in code |
|---|---|---|---|
| `figma/insurance-liability-1254-2918.png` | Business insurance — **aansprakelijkheid** → `liability` | `1254:2918` | ✅ built 2026-09-28 |
| `figma/insurance-goods-1261-3350.png` | Business insurance — **goederen** → `goods` | `1261:3350` | ✅ built 2026-09-28 |

The photos were **not delivered** as files. Janne described them as reused, but 11
of the 13 are new. Their full-resolution originals were exported from the frames
with the Figma MCP `download_assets` tool (see the insurances table below).

Recycled copy in these frames:
- Liability's **recall** block carries marine's text ("Ook voor de dekking van
  andere risico's binnen het maritieme gebeuren…"). It was built with
  production's recall copy instead.
- Goods reused liability's intro word for word. ~~I reworded it~~ — **resolved
  2026-09-28 (later pull):** Janne wrote her own intros for both frames, and those
  are now on the site.

### 2026-09-28 batch (later pull) — the other 9 business insurances

`wireframes-19-6.metadata.json` was **refreshed to this pull** (new diff baseline).
Against the earlier 2026-09-28 dump:
- 9 "Verzekering" frames were added, so every business insurance now has a design.
- Liability's and goods' intros were rewritten.
- "Home Wonen & Leven" (`789:1276`) got shorter (8046 → 7416px) with no content
  change.

Only the multi-block frames were screenshotted. The single-block ones pair from
the delivered photos' shapes.

| File | What it is | Figma node | Status in code |
|---|---|---|---|
| `figma/insurance-vehicles-1267-4112.png` | **voertuigen** → `vehicles` (7 blocks, all new copy) | `1267:4112` | ✅ built |
| `figma/insurance-marine-1267-4857.png` | **marine** → `marine` (pleziervaartuigen block is new copy) | `1267:4857` | ✅ built |
| `figma/insurance-transport-1267-4508.png` | **transport** → `transport` | `1267:4508` | ✅ built |
| `figma/insurance-events-1267-5738.png` | **evenementen** → `events` | `1267:5738` | ✅ built |
| `figma/insurance-construction-1267-3793.png` | **bouwrisico's** → `construction` | `1267:3793` | ✅ built |
| — | **arbeidsongevallen** → `workAccidents` | `1267:5350` | ✅ built |
| — | **digitale risico's** → `digitalRisks` | `1267:5564` | ✅ built |
| — | **fiets** → `bicycle` (block is new copy) | `1267:6027` | ✅ built |
| — | **sport** → `sport` (block is new copy) | `1267:6220` | ✅ built |

Other than those new blocks, every block reuses a sector's copy word for word.
The marine anchor bar lists "overige" before "pleziervaartuigen", but the blocks
run the other way round, so the bar follows the blocks.

## approach

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `approach/advisor-client-meeting-desk.webp` | `approach/advisor-client-meeting-desk.png` | `Aanpak/impakt 20250203-31.png` |
| `approach/open-plan-office-desks.webp` | `approach/open-plan-office-desks.jpg` | `impakt 20250527-5.jpg` |

## contact

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `contact/dhondt-insurance-building.webp` | `contact/dhondt-insurance-building.png` | `Contact/D'hondt_Insurance_Building.png` |
| `contact/employee-headset-call-center.webp` | `contact/employee-headset-call-center.png` | `Contact/impakt 20250527-50.png` |
| ~~`contact/fvc-office-signage.webp`~~ (removed 2026-10-15) | `contact/fvc-office-signage.png` | `Contact/Schermafbeelding 2026-06-17 om 15.35.26.png` |
| ~~`contact/warsaw-office-skyscraper.webp`~~ (removed 2026-10-15) | `contact/warsaw-office-skyscraper.png` | `Contact/Schermafbeelding 2026-06-17 om 15.50.48.png` |

## home

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `home/team-container-terminal.webp` | `home/team-container-terminal.jpg` | `Home/148 D'hondt Insurance (59 of 80).jpg` |
| `home/family-car-soccer.webp` | `home/family-car-soccer.jpeg` | `Home/AdobeStock_435057869.jpeg` |
| ~~`home/two-advisors-portrait.webp`~~ (removed 2026-10-16, the home news block now shows real articles) | `home/two-advisors-portrait.jpg` | `Home/impakt 20250527-136.jpg` |
| ~~`home/team-meeting-lab-lobby.webp`~~ (removed 2026-10-19) | `home/team-meeting-lab-lobby.jpg` | `Home/impakt 20250527-137.jpg` |
| `home/advisor-desk-original.webp` | `home/advisor-desk-original.jpg` | `Home/impakt 20250527-16.jpg` |
| `home/advisor-desk.webp` | `home/advisor-desk.jpg` | `Home/impakt 20250527-16-bewerkt.jpg` |
| `home/open-office-plants.webp` | `home/open-office-plants.jpg` | `Home/impakt 20250527-2.jpg` |
| ~~`home/signing-document-pen.webp`~~ (removed 2026-10-19) | `home/signing-document-pen.jpg` | `Home/impakt 20250527-35.jpg` |
| `home/office-employees-desks.webp` | `home/office-employees-desks.jpg` | `Home/impakt 20250527-5.jpg` |
| `home/coffee-break-chat.webp` | `home/coffee-break-chat.jpg` | `Home/impakt 20250527-62.jpg` |
| `home/foosball-game-office.webp` | `home/foosball-game-office.jpg` | `Home/impakt 20250527-66.jpg` |

## jobs

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `jobs/team-working-office-desk.webp` | `jobs/team-working-office-desk.jpg` | `Jobs/impakt 20250527-33.jpg` |
| `jobs/colleagues-collaborating-laptop.webp` | `jobs/colleagues-collaborating-laptop.jpg` | `Jobs/impakt 20250527-39.jpg` |
| `jobs/open-plan-office-workspace.webp` | `jobs/open-plan-office-workspace.png` | `Jobs/impakt 20250527-9.png` |

## news

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `news/client-handover-brochure-reception.webp` | `news/client-handover-brochure-reception.jpg` | `Nieuws/impakt 20250527-1.jpg` |
| `news/workplace-accident-reporting-2027.webp` | `news/AdobeStock_520480718_lichter.jpg` | `AdobeStock_520480718_lichter.jpg` |
| ~~`news/business-meeting-growth-chart.webp`~~ (removed 2026-10-19) | `news/business-meeting-growth-chart.jpeg` | `Nieuws/openart-0217738374800441f48ceb9aa55112abbdf6fec19339eb33d9e1e_0_1773837521942_ac3efdc4.jpeg` |
| `news/contractor-van-tools-equipment.webp` | `news/contractor-van-tools-equipment.jpg` | `Nieuws/openart-image_1778575765535_1ea14b03_1778575766478_bd54e304.jpg` |
| `news/mediterranean-holiday-home-sea-view.webp` | `news/mediterranean-holiday-home-sea-view.jpg` | `Nieuws/Verzekering eigendom buitenland.jpg` |
| `news/sellers-interest-cargo-insurance.webp` | `news/sellers-interest-cargo-insurance.png` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2026/09/Verkoopsbelang_Header.png |
| `news/vehicle-inspection-rules-flanders.webp` | `news/vehicle-inspection-rules-flanders.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2026/08/Wijziging-regelgeving-technische-keuring.jpg |
| `news/right-to-be-forgotten-insurance.webp` | `news/right-to-be-forgotten-insurance.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2026/06/Recht-om-vergeten-te-worden.jpg |
| `news/insurance-tax-increase-july-2026.webp` | `news/insurance-tax-increase-july-2026.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2026/03/DI_Blog_Verzekeringstaks-2.jpg |
| `news/retention-is-the-new-recruitment.webp` | `news/retention-is-the-new-recruitment.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2025/10/impakt-20250527-136.jpg |
| `news/vapz-contribution-changes-2026.webp` | `news/vapz-contribution-changes-2026.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2025/10/successful-businessman-with-headphones-using-tablet-cafe-bar-2.jpg |
| `news/machinery-breakdown-insurance.webp` | `news/machinery-breakdown-insurance.png` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2025/09/DHONDTINSURANCE_SOCIALS-KRAAN.png |
| `news/acquisition-of-two-brokerages.webp` | `news/acquisition-of-two-brokerages.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2025/04/148-Dhondt-Insurance-71-of-80.jpg |
| `news/carine-bogaert-retirement.webp` | `news/carine-bogaert-retirement.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2025/04/Carine_Bo_BUR.jpg |
| `news/occupational-accidents-when-working-from-home.webp` | `news/occupational-accidents-when-working-from-home.png` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2022/05/arbeidsongevallen_blog_artikel.png |
| `news/case-study-the-jane.webp` | `news/case-study-the-jane.png` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2022/05/rechthoek_blog.png |
| `news/case-study-corneel-geerts-transport.webp` | `news/case-study-corneel-geerts-transport.png` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2022/02/rechthoek_blog.png |
| `news/case-study-deltarent.webp` | `news/case-study-deltarent.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2022/01/verhouding_website.jpg |
| `news/internationalisation-strategy.webp` | `news/internationalisation-strategy.jpg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2020/03/twenty20_ecef135a-57d9-48a5-b7c2-6a123026dd71.jpg |
| `news/safe-t-prevention-programme.webp` | `news/safe-t-prevention-programme.jpeg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2019/09/AdobeStock_272785859.jpeg |
| `news/cyber-insurance-policy.webp` | `news/cyber-insurance-policy.jpeg` | old site blog, https://www.dhondt-insurance.com/wp-content/uploads/2019/09/AdobeStock_206101585.jpeg |

## about

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `about/team-container-terminal.webp` | `about/team-container-terminal.png` | `Over ons/148 D'hondt Insurance (59 of 80).png` |
| `about/team-reach-stacker.webp` | `about/team-reach-stacker.jpg` | `148_Dhondt_Insurance.jpg` (2026-12-02: replaces team-container-terminal as the Over ons hero, 2576px wide, crop `object-[50%_22%]`) |
| ~~`about/dhondt-insurance-building.webp`~~ (removed 2026-10-19) | `about/dhondt-insurance-building.png` | `Over ons/D'hondt_Insurance_Building.png` |
| `about/louic-matthijs.webp` | `about/louic-matthijs.jpg` | `Over ons/impakt 20250527-131.jpg` |
| `about/kurt-dhondt.webp` | `about/kurt-dhondt.jpg` | `Over ons/impakt 20250527-132.jpg` |
| `about/leadership-group.webp` | `about/team-portrait-lounge.jpg` | `Over ons/impakt 20250527-140.jpg` (2026-11-30: Janne's retouched version without Louic Matthijs, 2576px wide; renamed from team-portrait-lounge.webp so no cache serves the old photo) |
| `about/matthias-de-croock.webp` | `about/matthias-de-croock.jpg` | `Over ons/impakt 20250527-146.jpg` |
| `about/leen-gezelle.webp` | `about/leen-gezelle.jpg` | `Over ons/impakt 20250527-151.jpg` |
| `about/client-meeting-table.webp` | `about/client-meeting-table.jpg` | `Over ons/impakt 20250527-93.jpg` |
| `about/client-meeting-table-closeup.webp` | — (cropped from the web version above: 1597×1524 at x=801,y=582) | `Over ons/impakt 20250527-93.jpg` |
| `about/jan-breydel-stadium.webp` | `about/jan-breydel-stadium.jpg` | `Over ons/PHOTO-2022-02-27-11-23-03-2.jpg` |

## sectors

### 2026-08-26 batch — horeca, retail, voeding & brouwerij, energie

Delivered as four folders in the repo root and filed from there. Usage:

- **hospitality** and **retail** are wired up in `config/sectors.ts` — hero plus
  one photo per block. **The pairings were set by the designer** on 2026-08-26,
  correcting an initial guess of mine that matched photos to whatever the block
  title suggested. They are a deliberate choice, so do not "fix" them back:
  horeca's *brandverzekering* carries the counter shot rather than the kitchen,
  and retail's *cyberverzekering* the shelf-stocking shot rather than the tablet.
- **food-beverage** and **energy** are staged but **not wired**: the first is
  waiting on a usable Figma frame, the second has no design at all. Both remain
  `stub: true`, with their photos ready in `/images/sectors/{slug}/`.
  <br>**Superseded 2026-08-27** — energy *does* have a design (`1121:1577`); the
  claim above came from that frame being mislabelled as marine. See the
  2026-08-27 batch. food-beverage is still unfinished, unchanged in that pull.

In every folder the one wide `openart-*` image (~2.4:1) is the hero; the
3:2 AdobeStock frames are the blocks.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `sectors/construction/workers-scaffolding-building-facade.webp` | `sectors/construction/workers-scaffolding-building-facade.jpeg` | `Sectoren/Bouw/AdobeStock_1218414892.jpeg` |
| `sectors/construction/architect-couple-house-tablet.webp` | `sectors/construction/architect-couple-house-tablet.jpeg` | `Sectoren/Bouw/AdobeStock_70508297.jpeg` |
| `sectors/construction/rainy-construction-site-cranes.webp` | `sectors/construction/rainy-construction-site-cranes.jpg` | `Sectoren/Bouw/openart-image_1782206037668_b459ce3f_1782206038248_9719fbac.jpg` |
| `sectors/construction/excavator-construction-site.webp` | `sectors/construction/excavator-construction-site.jpg` | `Sectoren/Bouw/openart-image_1782206176784_f6892d51_1782206177443_6cd43cfa.jpg` |
| `sectors/construction/worker-drilling-wooden-plank.webp` | `sectors/construction/worker-drilling-wooden-plank.jpg` | `Sectoren/Bouw/pexels-mikael-blomkvist-8961401.jpg` |
| `sectors/it/developer-coding-dual-monitors.webp` | `sectors/it/developer-coding-dual-monitors.png` | `Sectoren/IT & Technologie/impakt 20250527-96.png` |
| `sectors/it/male-hands-holding-professional-camera-looks-photos-sitting-cafe-with-laptop-8353-6240-aspect-ratio-590-480.avif` | `sectors/it/male-hands-holding-professional-camera-looks-photos-sitting-cafe-with-laptop-8353-6240-aspect-ratio-590-480.avif` | `Sectoren/IT & Technologie/male-hands-holding-professional-camera-looks-photos-sitting-cafe-with-laptop_8353-6240-aspect-ratio-590-480.avif` |
| `sectors/it/damaged-network-cable-server-rack.webp` | `sectors/it/damaged-network-cable-server-rack.png` | `Sectoren/IT & Technologie/openart-image_1782726836400_cc8d14b8_1782726837303_b9fa0a93.png` |
| `sectors/it/business-team-laptop-meeting.webp` | `sectors/it/business-team-laptop-meeting.jpg` | `Sectoren/IT & Technologie/team-process-creation-min-scaled-aspect-ratio-590-480-scaled.jpg` |
| `sectors/logistics/worker-walking-truck-dock.webp` | `sectors/logistics/worker-walking-truck-dock.jpeg` | `Sectoren/Logistiek & Transport/AdobeStock_1388707096-min-scaled-aspect-ratio-1600-800-scaled.jpeg` |
| `sectors/logistics/attaching-trailer-tow-hitch.webp` | `sectors/logistics/attaching-trailer-tow-hitch.jpeg` | `Sectoren/Logistiek & Transport/AdobeStock_1565907769-scaled-aspect-ratio-590-480-scaled.jpeg` |
| `sectors/logistics/worker-clipboard-delivery-van.webp` | `sectors/logistics/worker-clipboard-delivery-van.jpeg` | `Sectoren/Logistiek & Transport/AdobeStock_1871761277.jpeg` |
| `sectors/logistics/truck-winter-highway.webp` | `sectors/logistics/truck-winter-highway.jpeg` | `Sectoren/Logistiek & Transport/AdobeStock_1944754531.jpeg` |
| `sectors/logistics/warehouse-team-meeting.webp` | `sectors/logistics/warehouse-team-meeting.jpeg` | `Sectoren/Logistiek & Transport/AdobeStock_1953368723.jpeg` |
| `sectors/logistics/driver-blue-truck-shirt-cell-brought-goods-min-scaled-aspect-ratio-590-480-scaled.webp` | `sectors/logistics/driver-blue-truck-shirt-cell-brought-goods-min-scaled-aspect-ratio-590-480-scaled.jpg` | `Sectoren/Logistiek & Transport/driver-blue-truck-shirt-cell-brought-goods-min-scaled-aspect-ratio-590-480-scaled.jpg` |
| `sectors/logistics/stressed-worker-laptop-workshop.webp` | `sectors/logistics/stressed-worker-laptop-workshop.jpg` | `Sectoren/Logistiek & Transport/these-designs-are-giving-me-headache.jpg` |
| `sectors/marine/sport-fishing-boat-ocean.webp` | `sectors/marine/sport-fishing-boat-ocean.jpeg` | `Sectoren/Marine/AdobeStock_415402833-min-scaled-aspect-ratio-1600-800-scaled.jpeg` |
| `sectors/marine/port-workers-container-crane.webp` | `sectors/marine/port-workers-container-crane.jpeg` | `Sectoren/Marine/AdobeStock_499354108-min-aspect-ratio-590-480-1-scaled.jpeg` |
| `sectors/marine/ropes-tied-metal-bollard-min-scaled-aspect-ratio-590-480-scaled.webp` | `sectors/marine/ropes-tied-metal-bollard-min-scaled-aspect-ratio-590-480-scaled.jpg` | `Sectoren/Marine/ropes-tied-metal-bollard-min-scaled-aspect-ratio-590-480-scaled.jpg` |
| `sectors/marine/cargo-ship-containers-deck.webp` | `sectors/marine/cargo-ship-containers-deck.jpg` | `Sectoren/Marine/water-travel-transportation-tranquil-scene-public-transportation-orange-ship-red-large-container-big_t20_3J44b7-scaled-1-aspect-ratio-590-480.jpg` |
| `sectors/passenger-transport/passenger-transport-bus-motion.webp` | `sectors/passenger-transport/passenger-transport-bus-motion.png` | `Firefly_Gemini Flash_bus in motion, ideaal voor een achtergrondfoto, bijna niets van een achtergrond zicht 646390 (1).png` |
| `sectors/media-events/youth-sports-team-huddle.webp` | `sectors/media-events/youth-sports-team-huddle.jpeg` | `Sectoren/Media & Event/AdobeStock_1494869885-min-scaled-aspect-ratio-590-480-scaled.jpeg` |
| `sectors/media-events/wet-folding-chairs-lawn.webp` | `sectors/media-events/wet-folding-chairs-lawn.jpeg` | `Sectoren/Media & Event/AdobeStock_1840017846-min-scaled-aspect-ratio-590-480-scaled.jpeg` |
| `sectors/media-events/hands-holding-video-camera.webp` | `sectors/media-events/hands-holding-video-camera.jpeg` | `Sectoren/Media & Event/AdobeStock_235414759.jpeg` |
| `sectors/media-events/dancers-outdoor-performance.webp` | `sectors/media-events/dancers-outdoor-performance.jpeg` | `Sectoren/Media & Event/AdobeStock_530004757-min-scaled-aspect-ratio-590-480-scaled.jpeg` |
| `sectors/media-events/photographer-outdoor-festival.webp` | `sectors/media-events/photographer-outdoor-festival.jpg` | `Sectoren/Media & Event/openart-image_1782214839241_c3803cc8_1782214839982_0c07bf42.jpg` |
| `sectors/environment/recycling-facility-yard.webp` | `sectors/environment/recycling-facility-yard.png` | `Sectoren/Milieu & Recyclage/openart-image_1782728301761_9aaadef0_1782728302431_a5e366dc.png` |
| `sectors/environment/oil-spill-industrial-yard.webp` | `sectors/environment/oil-spill-industrial-yard.png` | `Sectoren/Milieu & Recyclage/openart-image_1782728782481_2b591920_1782728782950_0ec65529.png` |
| `sectors/production/businessman-declining-sales-chart.webp` | `sectors/production/businessman-declining-sales-chart.jpeg` | `Sectoren/Productie/AdobeStock_130381156-min-scaled-aspect-ratio-590-480-scaled.jpeg` |
| `sectors/production/worker-inspecting-printed-sheets.webp` | `sectors/production/worker-inspecting-printed-sheets.jpeg` | `Sectoren/Productie/AdobeStock_617216201.jpeg` |
| `sectors/production/lumber-warehouse-workers.webp` | `sectors/production/lumber-warehouse-workers.jpeg` | `Sectoren/Productie/AdobeStock_681800774.jpeg` |
| `sectors/production/workers-cardboard-factory-machine.webp` | `sectors/production/workers-cardboard-factory-machine.jpeg` | `Sectoren/Productie/AdobeStock_689448895.jpeg` |

| `sectors/hospitality/busy-cafe-interior.webp` | `sectors/hospitality/busy-cafe-interior.png` | `Horeca/openart-image_1787229872068_6fe75a28_1787229872614_dafaccfd.png` |
| `sectors/hospitality/chef-plating-steak-dish.webp` | `sectors/hospitality/chef-plating-steak-dish.jpeg` | `Horeca/AdobeStock_128521888.jpeg` |
| `sectors/hospitality/owner-tablet-restaurant-entrance.webp` | `sectors/hospitality/owner-tablet-restaurant-entrance.jpeg` | `Horeca/AdobeStock_524581961.jpeg` |
| `sectors/hospitality/closed-sign-restaurant-window.webp` | `sectors/hospitality/closed-sign-restaurant-window.jpeg` | `Horeca/AdobeStock_260318921.jpeg` |
| `sectors/hospitality/staff-tablet-cafe-counter.webp` | `sectors/hospitality/staff-tablet-cafe-counter.jpeg` | `Horeca/AdobeStock_2014827571.jpeg` |
| `sectors/retail/family-trolley-supermarket.webp` | `sectors/retail/family-trolley-supermarket.png` | `Retail/openart-image_1787233212200_2e3a0fd1_1787233212962_359dbd99.png` |
| `sectors/retail/assistant-stocking-shelves.webp` | `sectors/retail/assistant-stocking-shelves.jpeg` | `Retail/AdobeStock_208476654.jpeg` |
| `sectors/retail/customer-basket-supermarket-aisle.webp` | `sectors/retail/customer-basket-supermarket-aisle.jpeg` | `Retail/AdobeStock_529344738.jpeg` |
| `sectors/retail/shopper-bags-shopping-centre.webp` | `sectors/retail/shopper-bags-shopping-centre.jpeg` | `Retail/AdobeStock_257205476.jpeg` |
| `sectors/retail/staff-stockroom-inventory-tablet.webp` | `sectors/retail/staff-stockroom-inventory-tablet.jpeg` | `Retail/AdobeStock_235935861.jpeg` |
| `sectors/food-beverage/worker-between-fermentation-tanks.webp` | `sectors/food-beverage/worker-between-fermentation-tanks.png` | `Voeding & Brouwerij/openart-image_1787234596185_c0e4f633_1787234596723_553371d5.png` |
| `sectors/food-beverage/technician-brewing-tanks.webp` | `sectors/food-beverage/technician-brewing-tanks.jpeg` | `Voeding & Brouwerij/AdobeStock_1746268639.jpeg` |
| `sectors/food-beverage/beverage-production-hall-pallets.webp` | `sectors/food-beverage/beverage-production-hall-pallets.jpeg` | `Voeding & Brouwerij/AdobeStock_182858749.jpeg` |
| `sectors/food-beverage/forklift-beer-kegs-warehouse.webp` | `sectors/food-beverage/forklift-beer-kegs-warehouse.jpeg` | `Voeding & Brouwerij/AdobeStock_54500766.jpeg` |
| `sectors/food-beverage/silos-tanker-truck.webp` | `sectors/food-beverage/silos-tanker-truck.jpeg` | `Voeding & Brouwerij/AdobeStock_561831575.jpeg` |
| `sectors/food-beverage/bottling-line-conveyor.webp` | `sectors/food-beverage/bottling-line-conveyor.jpeg` | `Voeding & Brouwerij/AdobeStock_641673793.jpeg` |
| `sectors/energy/offshore-wind-farm-sea.webp` | `sectors/energy/offshore-wind-farm-sea.png` | `Energie/nicholas-doherty-pONBhDyOFoM-unsplash.png` |
| `sectors/energy/installers-solar-panels-wind-farm.webp` | `sectors/energy/installers-solar-panels-wind-farm.jpeg` | `Energie/AdobeStock_1184571472.jpeg` |
| `sectors/energy/power-plant-cooling-towers-river.webp` | `sectors/energy/power-plant-cooling-towers-river.jpeg` | `Energie/AdobeStock_2112285502.jpeg` |
| `sectors/energy/gas-storage-spheres-plant.webp` | `sectors/energy/gas-storage-spheres-plant.jpeg` | `Energie/AdobeStock_815024118.jpeg` |

### 2026-08-27 batch — financiële instellingen, vastgoed

10 photos, delivered as two folders in the repo root and filed from there; the
source folders were removed once the masters were verified byte-identical. Web
cost ≈4.0 MB.

Both sectors are **staged, not wired** — `financial` and `realEstate` are still
`stub: true` in `config/sectors.ts`, and Janne's new frames for them had not been
pulled when these landed. Wiring either one up is a `detail` block plus
`SectorDetail.<key>` copy away; the photos are already in place.

The hero pick follows the batch convention (one wide ~2.4:1 AI-generated frame
per folder): `openart-*` for financial, and for vastgoed the ChatGPT-generated
frame, which is the same shape and the same role. Two departures from the usual
3:2 block shape, both deliberate — vastgoed's `architect-compass-blueprints` is
2.35:1 (a band, not a block) and `apartment-block-facade-birds` is the only
**portrait** photo in any sector folder (3:2 → 0.75). Neither crops well into a
standard block slot, so check them against the frame before assigning.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `sectors/financial/glass-office-tower-facade.webp` | `sectors/financial/glass-office-tower-facade.jpg` | `Financiële instellingen/openart-image_1787739084669_b802173f_1787739085484_c118bfff.jpg` |
| `sectors/financial/advisor-meeting-couple.webp` | `sectors/financial/advisor-meeting-couple.jpeg` | `Financiële instellingen/AdobeStock_171304969 (1).jpeg` |
| `sectors/financial/team-reviewing-financial-charts.webp` | `sectors/financial/team-reviewing-financial-charts.jpeg` | `Financiële instellingen/AdobeStock_303895937.jpeg` |
| `sectors/financial/coin-stacks-market-graph.webp` | `sectors/financial/coin-stacks-market-graph.jpeg` | `Financiële instellingen/AdobeStock_117784175.jpeg` |
| `sectors/financial/secure-login-padlock-laptop.webp` | `sectors/financial/secure-login-padlock-laptop.jpeg` | `Financiële instellingen/AdobeStock_502569900.jpeg` |
| `sectors/real-estate/empty-apartment-viewing.webp` | `sectors/real-estate/empty-apartment-viewing.png` | `Vastgoed/ChatGPT Image 26 aug 2026, 15_59_51.png` |
| `sectors/real-estate/agent-showing-couple-property.webp` | `sectors/real-estate/agent-showing-couple-property.jpeg` | `Vastgoed/AdobeStock_235020678.jpeg` |
| `sectors/real-estate/architect-compass-blueprints.webp` | `sectors/real-estate/architect-compass-blueprints.jpeg` | `Vastgoed/AdobeStock_2161262886.jpeg` |
| `sectors/real-estate/site-visit-construction-hard-hats.webp` | `sectors/real-estate/site-visit-construction-hard-hats.jpeg` | `Vastgoed/AdobeStock_341776315.jpeg` |
| `sectors/real-estate/apartment-block-facade-birds.webp` | `sectors/real-estate/apartment-block-facade-birds.jpg` | `Vastgoed/alexandr-hovhannisyan-OIVvwDIvmsk-unsplash.jpg` |

### 2026-09-17 batch — diensten, zelfstandigen, non-profit

14 photos, delivered as `Beelden_Sectoren-4/` in the repo root, filed from there and
the folder removed once every master was verified byte-identical. Web cost ≈6.2 MB.
Pairings are Janne's, read off the frames listed above (hero first, then blocks in
page order). The same delivery re-sent `Beelden_Sectoren-3/` (financial + vastgoed,
already on the site): only their masters were filed, under the names in the
2026-08-27 table, and that folder was removed too.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name | Used for |
|---|---|---|---|
| `sectors/services/roofer-cleaning-tiled-roof.webp` | `sectors/services/roofer-cleaning-tiled-roof.jpeg` | `Diensten/AdobeStock_386827688.jpeg` | hero |
| `sectors/services/advisor-smiling-desk-paperwork.webp` | `sectors/services/advisor-smiling-desk-paperwork.jpeg` | `Diensten/AdobeStock_1345150038.jpeg` | beroepsaansprakelijkheid |
| `sectors/services/cleaner-wiping-table.webp` | `sectors/services/cleaner-wiping-table.jpeg` | `Diensten/AdobeStock_338225520.jpeg` | BA uitbating |
| `sectors/services/client-clasped-hands-consultation.webp` | `sectors/services/client-clasped-hands-consultation.jpeg` | `Diensten/AdobeStock_842320979.jpeg` | cyber |
| `sectors/services/mechanic-changing-car-wheel.webp` | `sectors/services/mechanic-changing-car-wheel.jpeg` | `Diensten/AdobeStock_264576521.jpeg` | arbeidsongevallen |
| `sectors/self-employed/photographer-studio-shoot.webp` | `sectors/self-employed/photographer-studio-shoot.png` | `Zelfstandigen/openart-image_1787831041829_a8a567c5_1787831042447_3b1ab1be.png` | hero |
| `sectors/self-employed/hands-sketching-plans.webp` | `sectors/self-employed/hands-sketching-plans.jpeg` | `Zelfstandigen/AdobeStock_482557398.jpeg` | beroepsaansprakelijkheid |
| `sectors/self-employed/ceramicist-pottery-studio.webp` | `sectors/self-employed/ceramicist-pottery-studio.jpeg` | `Zelfstandigen/AdobeStock_550161262.jpeg` | BA uitbating |
| `sectors/self-employed/man-working-laptop-home.webp` | `sectors/self-employed/man-working-laptop-home.jpeg` | `Zelfstandigen/AdobeStock_197320486.jpeg` | cyber |
| `sectors/self-employed/barista-iced-coffee-counter.webp` | `sectors/self-employed/barista-iced-coffee-counter.jpeg` | `Zelfstandigen/AdobeStock_277818599.jpeg` | arbeidsongevallen |
| `sectors/non-profit/volunteers-cheering-outdoors.webp` | `sectors/non-profit/volunteers-cheering-outdoors.png` | `Non-profit/AdobeStock_2108281856.png` | hero |
| `sectors/non-profit/volunteer-food-donation-box.webp` | `sectors/non-profit/volunteer-food-donation-box.jpeg` | `Non-profit/AdobeStock_2042913223.jpeg` | BA organisator |
| `sectors/non-profit/volunteers-beach-cleanup.webp` | `sectors/non-profit/volunteers-beach-cleanup.jpeg` | `Non-profit/AdobeStock_524531301.jpeg` | BA uitbating |
| `sectors/non-profit/youth-football-match.webp` | `sectors/non-profit/youth-football-match.jpeg` | `Non-profit/AdobeStock_1886335088.jpeg` | objectieve aansprakelijkheid |

## tools

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `tools/client-meeting-laptop.webp` | `tools/client-meeting-laptop.png` | `Tools/impakt 20250527-87.png` |
| `tools/logo-toecan-verticaal-rgb.svg` | `tools/logo-toecan-verticaal-rgb.svg` | `Tools/Logo_Toecan_Verticaal_RGB.svg` |
| `tools/logo-building-login.webp` | `tools/logo-building-login.png` | `Tools/logo-building-login.png` |
| `tools/logo-klantenzone.webp` | `tools/logo-klantenzone.png` | `Tools/logo-klantenzone.png` |
| `tools/logo-mobiliss.svg` | `tools/logo-mobiliss.svg` | `Tools/logo-mobiliss.svg` |
| `tools/logo-mobility.svg` | `tools/logo-mobility.svg` | `Tools/logo-mobility.svg` |

## insurances

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name |
|---|---|---|
| `insurances/engineers-inspecting-industrial-pipeline.webp` | `insurances/engineers-inspecting-industrial-pipeline.jpeg` | `Verzekeringen/AdobeStock_2052895315.jpeg` |
| `insurances/workers-inspecting-brewery-tanks.webp` | `insurances/workers-inspecting-brewery-tanks.png` | `Verzekeringen/ChatGPT Image 22 jun 2026, 13_33_14.png` |
| `insurances/truck-winter-highway-logistics.webp` | `insurances/truck-winter-highway-logistics.jpg` | `Verzekeringen/truck-speeding-winter-highway-through-road-spray-logistics-motion.jpg` |

### 2026-09-25 batch — Wonen & Leven heroes

Six loose files in the repo root. They were filed from there and removed once each
master was verified byte-identical. Web cost ≈2.8 MB. Each file is a hero on one
personal-insurance page (`heroImage` in `config/insurances.ts`). Five are wide
panoramas (~3:1). The art one is 3:2 and crops into the hero band.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name | Used for |
|---|---|---|---|
| ~~`insurances/toy-house-on-beach-sand.webp`~~ (removed 2026-10-16) | `insurances/toy-house-on-beach-sand.jpeg` | `AdobeStock_625150801.jpeg` | brand |
| ~~`insurances/father-son-leaning-on-car.webp`~~ (removed 2026-10-15) | `insurances/father-son-leaning-on-car.jpeg` | `AdobeStock_232629957.jpeg` | auto |
| ~~`insurances/art-collector-living-room.webp`~~ (removed 2026-10-15) | `insurances/art-collector-living-room.jpg` | `toa-heftiba-RjoSHRD6IR0-unsplash.jpg` | kunst |
| ~~`insurances/athletes-starting-line-track.webp`~~ (removed 2026-10-15) | `insurances/athletes-starting-line-track.jpeg` | `AdobeStock_515195380.jpeg` | sport & event |
| ~~`insurances/family-wind-turbines-field.webp`~~ (removed 2026-10-15) | `insurances/family-wind-turbines-field.jpeg` | `AdobeStock_2049301643.jpeg` | familiale |
| ~~`insurances/motor-yacht-on-canal.webp`~~ (removed 2026-10-15) | `insurances/motor-yacht-on-canal.png` | `AdobeStock_439852407.png` | pleziervaartuigen |

### 2026-09-28 batch — business insurance photos (aansprakelijkheid, goederen)

These were first exported from the Figma frames (`download_assets`), because no
files had been sent yet. The later `Verzekeringen/` delivery included the real
originals of all of them except the liability hero. Those originals replaced the
exports as masters, and the WebPs were re-encoded from them. The model house
(2181px) and the excavator (1536px) are genuinely that small in the delivery too.
Two blocks reuse library photos: *recall* uses
`sectors/production/businessman-declining-sales-chart`, and *all risk elektronica*
uses the IT sector's camera `.avif`.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name | Used for |
|---|---|---|---|
| `insurances/office-handshake-glass-meeting-room.webp` | `insurances/office-handshake-glass-meeting-room.jpeg` | — (Figma export, not in the delivery) | aansprakelijkheid hero |
| ~~`insurances/hands-cracked-laptop-screen.webp`~~ (removed 2026-10-16) | `insurances/hands-cracked-laptop-screen.jpeg` | `Aansprakelijkheid/AdobeStock_637901045-min.jpeg` | BA uitbating |
| `insurances/phone-security-shield-icon.webp` | `insurances/phone-security-shield-icon.jpeg` | `Aansprakelijkheid/AdobeStock_1783886145-min.jpeg` | bestuurdersaansprakelijkheid |
| `insurances/nurse-handshake-reception.webp` | `insurances/nurse-handshake-reception.jpeg` | `Aansprakelijkheid/AdobeStock_852338378-min.jpeg` | beroepsaansprakelijkheid |
| `insurances/children-cheering-festival-crowd.webp` | `insurances/children-cheering-festival-crowd.jpg` | `Aansprakelijkheid/group-fans-gathered-thge-stadium-cheering-up-min.jpg` | objectieve aansprakelijkheid |
| `insurances/worker-gas-mask-hazard-tape.webp` | `insurances/worker-gas-mask-hazard-tape.jpeg` | `Aansprakelijkheid/AdobeStock_603306857-min.jpeg` | milieuaansprakelijkheid |
| `insurances/hands-protecting-model-house.webp` | `insurances/hands-protecting-model-house.jpg` | `Property/Property-Insurance-cover.jpg` | goederen hero |
| `insurances/handing-pen-contract-clipboard.webp` | `insurances/handing-pen-contract-clipboard.jpg` | `Property/closeup-unrecognizable-couple-signing-contract-with-financial-advisor-min.jpg` | bedrijfsschade |
| `insurances/excavator-tipped-over-roadside.webp` | `insurances/excavator-tipped-over-roadside.png` | `Property/DHONDTINSURANCE_SOCIALS-KRAAN (1).png` | machinebreuk |
| `insurances/signing-contract-advisor.webp` | `insurances/signing-contract-advisor.jpg` | `Property/happy-young-asian-couple-realtor-agent-min.jpg` | brandverzekering |
| `insurances/sculptor-chiselling-statue.webp` | `insurances/sculptor-chiselling-statue.jpg` | `Property/side-view-woman-clay-sculpting-min.jpg` | kunstverzekering |

### 2026-09-28 batch — `Verzekeringen/` delivery (the other 9 business insurances)

45 images plus the non-profit header were delivered in the repo root: one folder
per business insurance, with "Property" being goederen. They were filed from there
and removed once every master was verified byte-identical. Web cost ≈12 MB,
including the re-encodes above. Pairings were read off the frames.

**Reused as-is** (already on the site as good 2560px web versions): 13 photos from
the construction, IT, logistics, marine and media-events sectors. This machine had
no masters for them yet, so their delivered originals were filed as masters under
the existing slugs. The IT camera photo came as a 626px `.jpg`, which is barely
larger than the web `.avif`, so it was filed as a master only. The Transport folder
held two copies of `AdobeStock_1388707096`; the full-quality one was kept.

**Small originals:** the voertuigen hero (1920px), the crashed truck (**900×600**,
the web version is soft) and the bouwrisico's hero (1920px). If Janne has larger
versions, they are worth swapping in.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name | Used for |
|---|---|---|---|
| `insurances/truck-motion-tunnel.webp` | `insurances/truck-motion-tunnel.jpg` | `Voertuigen/rotex-transport-1.jpg` | voertuigen hero |
| `insurances/parked-cars-row.webp` | `insurances/parked-cars-row.jpeg` | `Voertuigen/AdobeStock_313526920.jpeg` | BA voertuig |
| `insurances/hand-opening-car-door.webp` | `insurances/hand-opening-car-door.jpg` | `Voertuigen/opening-car-door-man-hand-opening-car-door-close-up-min.jpg` | omnium voertuig |
| `insurances/blue-truck-highway.webp` | `insurances/blue-truck-highway.jpeg` | `Voertuigen/AdobeStock_287667476.jpeg` | BA vrachtwagen/trekker |
| `insurances/red-truck-crashed-roadside.webp` | `insurances/red-truck-crashed-roadside.webp` | `Voertuigen/Falling-Cargo-Truck-Accidents-JLG.webp` | omnium vrachtwagen/trekker |
| `insurances/blue-bus-city-motion.webp` | `insurances/blue-bus-city-motion.jpeg` | `Voertuigen/AdobeStock_485660926.jpeg` | BA bus |
| `insurances/bus-door-closeup.webp` | `insurances/bus-door-closeup.jpeg` | `Voertuigen/AdobeStock_359167248.jpeg` | omnium bus |
| `insurances/mobile-crane-cab.webp` | `insurances/mobile-crane-cab.jpeg` | `Voertuigen/AdobeStock_134322488.jpeg` | machinebreuk transport |
| `insurances/sailing-yacht-marina.webp` | `insurances/sailing-yacht-marina.jpg` | `Marine/view-beautiful-white-yacht-daylight-sea-background-min-2-scaled-aspect-ratio-590-480-scaled.jpg` | marine — pleziervaartuigen |
| `insurances/workers-hi-vis-tablet-trucks.webp` | `insurances/workers-hi-vis-tablet-trucks.jpg` | `Transport/medium-shot-men-wearing-equipment-min.jpg` | transport — CMR |
| `insurances/conference-audience-speaker.webp` | `insurances/conference-audience-speaker.jpeg` | `Evenementen/AdobeStock_503243650-min.jpeg` | evenementen hero |
| `insurances/construction-site-aerial.webp` | `insurances/construction-site-aerial.jpg` | `Bouwrisico's/AdobeStock_195839263.jpg` | bouwrisico's hero |
| `insurances/architect-drawing-floor-plan.webp` | `insurances/architect-drawing-floor-plan.jpg` | `Bouwrisico's/pexels-tima-miroshnichenko-6615234.jpg` | tienjarige aansprakelijkheid |
| `insurances/hard-hat-on-worksite-floor.webp` | `insurances/hard-hat-on-worksite-floor.jpeg` | `Arbeidsongeval/AdobeStock_855950740.jpeg` | arbeidsongevallen hero |
| `insurances/warehouse-worker-falling-boxes.webp` | `insurances/warehouse-worker-falling-boxes.jpeg` | `Arbeidsongeval/AdobeStock_390578888.jpeg` | arbeidsongevallen block |
| `insurances/hands-typing-laptop-city.webp` | `insurances/hands-typing-laptop-city.jpg` | `Digitale risico's/AdobeStock_493619792_2.jpg` | digitale risico's hero |
| `insurances/family-cycling-mountains.webp` | `insurances/family-cycling-mountains.jpeg` | `Fiets/AdobeStock_532428221.jpeg` | fiets hero |
| `insurances/road-cyclist-sunlit.webp` | `insurances/road-cyclist-sunlit.jpeg` | `Fiets/AdobeStock_356901105.jpeg` | fietsverzekering |
| `insurances/basketball-hoop-sky.webp` | `insurances/basketball-hoop-sky.jpeg` | `Sport/AdobeStock_462742697.jpeg` | sport hero |
| `insurances/footballer-stadium-seats.webp` | `insurances/footballer-stadium-seats.jpg` | `Sport/sportsman-soccer-ball-stadium-min.jpg` | persoonlijke ongevallen sporters |
| `sectors/non-profit/volunteers-embracing-riverside.webp` | `sectors/non-profit/volunteers-embracing-riverside.png` | `Headerafbeelding_Sector_Non-profit.png` | **non-profit sector hero** (replaces `volunteers-cheering-outdoors`, whose web file was removed; its master is kept) |

### ⛔ The food-beverage frame (`1116:1129`) is unfinished

Do not implement it as-is. It is a duplicated template Janne has not filled in:

- its hero heading reads **"ADVIES IN VERZEKERINGEN voor de media- en
  entertainmentsector"** — the wrong sector entirely;
- both intro paragraphs are **construction's** intro verbatim
  ("Onverwachte schade of constructiefouten … opdrachtgevers als bouwprofessionals").

Its *blocks* are fine and mostly already written elsewhere (`recall` is new and
genuinely food-relevant; machinebreuk / bedrijfsschade / BA uitbating / brand all
exist). So once Janne supplies a real heading and intro, lighting it up is the
same 20-minute job as hospitality and retail were.

### Recycled block copy in the new frames

The block bodies in all three new frames are largely pasted from sectors that
were already built — which is fine, because these are generic insurance
descriptions that legitimately repeat, and reusing the existing translation keys
keeps a future wording fix consistent. One exception was **not** reused verbatim:

`brandverzekering` in the horeca and retail frames carries **construction's**
fire copy ("Tijdens werken … aan gebouwen in opbouw"), which reads wrong for a
restaurant or a shop. Both were built with the **generic** fire wording already
approved for the IT sector instead. Worth telling Janne, since her frames still
show the construction text.

### 2026-10-15 batch — major redesign

`wireframes-19-6.metadata.json` was **refreshed to this pull** (new diff baseline).
31 frames added, 14 removed, 10 changed: new sector-detail pages, redesigned business
and personal insurance pages, 3 new personal insurances, and a new contact page. The
full breakdown, the five new screenshots and the to-do list are in
[`wireframes-2026-10-15.md`](wireframes-2026-10-15.md). The frame copy is in
`figma/wireframes-2026-10-15-texts.txt`.

### 2026-10-15 photo batch — `Beelden_Dhondt-V2`

Twelve files in a `Beelden_Dhondt-V2` folder in the repo root, for the 2026-10-15
redesign. Each was converted here (WebP q88, max 3200px wide) and its master copied
across. Web cost ≈4.9 MB. Nothing said where each photo goes, so the
"Used for" column is our reading of the frames. Only legal aid's is confirmed: the
2026-10-15 notes mention "the legal-aid woman signing". The five wide ones (~2.4:1
and 3:1) match the personal spotlight band's crop.

| Web (public/images/) | Master (docs/assets/photos/) | Original delivered name | Used for |
|---|---|---|---|
| `insurances/classic-car-container-terminal.webp` | `…/classic-car-container-terminal.png` | `026f6879-225d-42ee-89d7-4ea4a0380e85.png` | personal car (replaces father-son-leaning-on-car) |
| `insurances/painter-in-studio.webp` | `…/painter-in-studio.png` | `Kunstenaar aan het werk in zijn atelier.png` | personal art (replaces art-collector-living-room) |
| `insurances/businesswoman-signing-at-desk.webp` | `…/businesswoman-signing-at-desk.jpg` | `businesswoman-working-her-desk.jpg` | legal aid |
| `insurances/woman-laptop-living-room.webp` | `…/woman-laptop-living-room.png` | `Gezellige thuiswerkplek in de woonkamer.png` | personal fire / brand (client, 2026-10-16; replaces toy-house-on-beach-sand) |
| `insurances/hourglass-on-beach.webp` | `…/hourglass-on-beach.png` | `openart-image_1791970702302_….png` | pension & death |
| `insurances/surfer-on-wave.webp` | `…/surfer-on-wave.jpg` | `sincerely-media-oC32cy4x-ZA-unsplash.jpg` | sport & event (replaces athletes-starting-line-track) |
| `insurances/football-on-lawn.webp` | `…/football-on-lawn.jpg` | `martin-derksen-rEbGZp09a_4-unsplash.jpg` | family (replaces family-wind-turbines-field) |
| `insurances/lifebuoy-boat-deck.webp` | `…/lifebuoy-boat-deck.jpg` | `raiday-zhang-ElcdRSC4xno-unsplash.jpg` | pleasure boats (replaces motor-yacht-on-canal) |
| `insurances/electrician-switchboard.webp` | `insurances/electrician-switchboard.jpg` | `male-electrician-works-switchboard-with-electrical-connecting-cable.jpg` | aansprakelijkheid → BA uitbating (per frame `1339:5042`; replaces hands-cracked-laptop-screen) |
| `sectors/construction/architect-compass-floor-plan.webp` | `…/architect-compass-floor-plan.jpg` | `tienjarige_architect.jpg` | construction → ten-year liability |
| `sectors/logistics/courier-van-fragile-parcels.webp` | `…/courier-van-fragile-parcels.jpg` | `pexels-tima-miroshnichenko-6169126.jpg` | **unused**: the CMR frame shows the truck, `insurances/truck-winter-highway-logistics` |
| `contact/office-map.webp` | `contact/office-map.png` | `Kaart kantoren.png` | contact "Onze kantoren" map (has transparency; pins and city names are drawn into it) |

The five photos these replace were deleted from `public/images/` on 2026-10-15, along
with the two contact office photos the redesigned "Onze kantoren" no longer shows.
They are struck through in the tables above. Their masters stay in
`docs/assets/photos/`. The delivery folder was removed after its 12 files were
verified byte-identical to the masters.
