# Wireframe update — 2026-10-15

Pulled from Figma (`YxTbwdKdSjx7A1lbSCQnZM`, board `19:6`) with **6 read calls**:
1 `get_metadata` and 5 native-resolution screenshots. That is the full Starter
allowance for October, so **don't expect to be able to pull from Figma again until
November**. Everything below comes from this pull:

- `docs/assets/figma/wireframes-19-6.metadata.json`: refreshed, and the new diff baseline.
- `docs/assets/figma/wireframes-2026-10-15-texts.txt`: the text of every new or
  changed frame, with the nav and footer boilerplate stripped. Changed frames are
  diffed, with `+` for added text and `-` for removed text. **Use this as the copy
  source**, because a frame we did not screenshot still has all its text here.
- Screenshots, one per new template (see [the table](#cached-screenshots)).

Against the 2026-09-28 baseline there are 31 frames added, 14 removed and 10 changed.

**Status (2026-10-15, end of day):** the templates below are built. See
[Built](#built-2026-10-15) for what was done and what was left open on purpose.

> **Copy is not final.** Janne is still waiting on text the CEO is reviewing, so
> much of the copy will change again. Build the **structure and templates** now
> and treat the frame text as provisional. Keep every string in translations so
> swapping it later only touches `nl.json` / `en.json`.

## The big picture

1. **Sector insurance detail pages (new page type).** A sector page's insurance
   cards now link to a dedicated page per insurance *within that sector*, with a
   breadcrumb like `LOGISTIEK & TRANSPORT > CMR`. So far this exists for 3 sectors:
   construction, logistics and production. The other 13 sector frames are untouched.
2. **New sector overview template.** It has a hero photo with a title tab, a
   2-column intro, and numbered arch cards for "specifieke verzekeringen" (each with
   an → arrow). Below that is the full business-insurance grid.
3. **Business insurance pages redesigned.** Each one is now a short page with a
   hero, a breadcrumb, a centred intro, and a **vertical tab list** of products on the
   left. The right-hand panel shows the selected product: its title, text, photo,
   and accordions (e.g. "Schade aan derden verzekeren / Wat wordt gedekt? / Mogelijke
   uitbreidingen"). This replaces the long stacked-block pages.
4. **Personal insurance pages redesigned and much longer.** The new sections are
   numbered risk cards, check-mark lists on navy, "optie 1 / optie 2" cards, an
   "Aanvullende waarborgen" band, a "Bijzondere situaties" band, and a full-width
   CTA band.
5. **3 new personal insurances:** **rechtsbijstand**, **hospitalisatie** and
   **pensioen & overlijden**.
6. **Contact page redesigned.** The frame is misnamed "Aanpak" in Figma.

## Global / layout

- [ ] **Header.** On business: `SECTOREN · ALLE VERZEKERINGEN · DIGITALE TOOLS ·
      CONTACT · [SCHADEAANGIFTE]`, with a small top row `OVER ONS · JOBS · NIEUWS`.
      On personal, `PERSOONLIJKE VERZEKERINGEN` replaces the first two. The labels
      match `Nav.*` already. Check the layout and the top row against the screenshots.
- [ ] **Footer.** "Onze tools" now lists **Sector catalog** after Klantenzone (we
      don't have a target URL, so ask). Opening hours read "Za-Zo: gesloten",
      **"Bijstand 24/7"**. The bottom also has "FSMA: 0451 836 292" and the social icons.
- [ ] Some personal frames still say "WONEN & LEVEN" in the toggle. That is stale:
      we already renamed it to "Particulier" (feedback of 2026-10-07).

## Home pages

- [ ] **Business home (`475:2362`).** The "internationaal" pillar now says
      "We bieden oplossingen aan over heel Europa." The pillar title
      "transport & digitalisering" was shortened to **"transport"**. The hero's
      "Ontdek onze verzekeringen" button and the **ondernemer/particulier toggle are
      gone**, so the hero looks simplified, but we have no screenshot of it.
- [ ] **Personal home (`789:1276`).** The "alle verzekeringen" business grid is
      removed (already on the feedback list). The personal grid adds **07 Bijstand**
      and **08 Hospitalisatie**. Pensioen & overlijden isn't in it yet, so ask. The
      hero toggle and button are gone, as on the business home.
      The personal intro now uses the **business intro**. **That is intentional
      (confirmed 2026-10-15):** both homes share one intro, so drop the separate
      `Home.intro*Personal` keys.

## Over ons (`717:58`)

- [ ] Figures: **3 kantoren · 40 medewerkers · 13 verschillende talen**. The figure
      "11 landen waar we actief zijn" becomes "3 kantoren"
      (`src/config/leadership.ts`).
- Sport section removed. That is already done in code.

## Contact (`1335:1987`, misnamed "Aanpak") — replaces `749:82`

- [ ] Hero: a photo (woman with a headset) with an arch-shaped white panel on the
      left holding "CONTACT" and "Persoonlijk advies nodig?".
- [ ] Form: phone and mail icons in the left column, and the fields in a 2-column
      grid on the right. The fields are the same as today: voornaam, achternaam,
      e-mail, telefoon, bedrijf, hoofdactiviteit, BTW, straat, postcode, plaats,
      message, attachments.
- [ ] "Onze kantoren" on sky: an **outline map of Europe** with Brugge, Moeskroen
      and Warschau pinned, and the 3 addresses on the right. Moeskroen and Warschau
      have a "Bezoek website" link.
- Compare against `components/contact/*`; much of it may already match.

## Business insurances — 11 new frames replace the old ones

Template: [`insurance-liability-1339-5042.png`](assets/figma/insurance-liability-1339-5042.png).
Each frame is breadcrumbed `verzekeringen > <category>`, and the vertical tabs list
the products.

| Frame | Category → slug | Tabs (products) | Notes |
|---|---|---|---|
| `1339:5042` | aansprakelijkheid → `liability` | BA uitbating & na levering, bestuurders-, beroeps-, objectieve aansprakelijkheid, recall, milieu | |
| `1341:5524` | **eigendom** → `goods` | bedrijfsschade, machinebreuk, beroepsaansprakelijkheid (?), brand, kunst | ⚠️ **"goederen" was renamed "eigendom"**, but the homepage grid still says "goederen", so ask. Electronics is gone from the tabs, and "beroepsaansprakelijkheid" looks misplaced. |
| `1341:5822` | bouwrisico's → `construction-risks` | ABR, tienjarige aansprakelijkheid | |
| `1341:6333` | voertuigen → `vehicles` | BA/omnium voertuig, vrachtwagen/trekker, bus; machinebreuk transport | |
| `1341:6631` | transport → `transport` | CMR, TCA, LPP | |
| `1341:7164` | marine → `marine` | binnenvaart, cargo, pleziervaartuigen, overige | |
| `1341:7709` | arbeidsongevallen → `work-accidents` | arbeidsongevallen | single tab |
| `1341:7966` | digitale risico's → `digital-risks` | cyberverzekering | single tab |
| `1341:8195` | evenementen → `events` | eventverzekering, annulatie, BA organisator | ⚠️ body text is marine's binnenvaart copy (placeholder) |
| `1341:8446` | fiets → `bicycle` | fietsverzekering | single tab |
| `1341:8669` | sport → `sport` | persoonlijke ongevallen sporters | ⚠️ body text is ABR copy (placeholder) |

Every frame has a **new intro paragraph** under "Verzekeringen op maat". The text is
in the texts file. The `TransportPackage` block and `InsuranceAnchorBar` don't appear
in the new design, so check whether they go.

## Sectors — new overview template + detail pages

Overview template: [`sector-logistics-1341-8900.png`](assets/figma/sector-logistics-1341-8900.png).
Detail template: [`sector-logistics-cmr-1341-9278.png`](assets/figma/sector-logistics-cmr-1341-9278.png).
This needs a new route, e.g. `/{locale}/business/sectors/{sector}/{insurance}`, with
the slug coming from the product keys that are already in `config/insurances.ts`.

The detail page has these sections:
- a breadcrumb and a title, then an intro paragraph and a photo in an arch;
- "Wat wordt gedekt?" with check items, sometimes with a stat card (e.g. "Maximale
  tussenkomst € 335.000") or "Geldig in";
- "Extra dekkingen" with `EXTRA` / `OPTIONEEL` badges;
- a navy CTA band ("Vervoert u stukgoed…?", "maak een afspraak");
- "Onze andere verzekeringen voor de … sector" as arch cards, plus "Advies op maat".

| Sector | Overview | Detail pages |
|---|---|---|
| **Bouw** (`construction`) | `770:1267` (rewritten: new intro incl. 2025 faillissementen-stat, 4 cards) | ABR `1336:2634` · tienjarige `1336:3200` · brand `1337:3579` · machinebreuk `1339:4345` |
| **Logistiek & transport** (`logistics`) | `1341:8900` (replaces `772:2102`, 6 cards) | CMR `1341:9278` · TCA `1341:9781` · LPP `1341:10145` · BA uitbating `1341:10925` · beroeps `1343:11378` · brand `1343:12110` |
| **Productie** (`production`) | `1344:12485` (replaces `772:2782`, 3 cards) | bedrijfsschade `1344:12863` · machinebreuk `1344:13362` · recall `1344:13776` |

- [x] **Detail pages built 2026-10-15:** `config/productDetails.ts`,
      `components/sectors/ProductDetail.tsx`, route `sectors/[slug]/[product]`,
      nl copy under `ProductDetail` (en falls back to nl until the CEO copy lands).
      No photos yet (placeholder). Nothing links to them until the new sector
      overview is built.

**A detail page belongs to the insurance, not to the sector (confirmed
2026-10-15).** Logistics → brand (`1343:12110`) being a copy of construction's brand
page is deliberate. A product's detail page has the same content whichever sector
links to it. So build **one detail page per product**, keyed by the product keys in
`config/insurances.ts`, and let the sector only set the breadcrumb and the "onze
andere verzekeringen voor de … sector" cards. Where two frames of the same product
differ (e.g. machinebreuk: "op de werf" vs "productielijnen"), use one text. The
CEO text will replace it anyway.

Copy leftovers in the frames (probably fixed by the CEO text):
- Logistics overview: the cards are titled "Specifieke verzekeringen voor de **bouwsector**".
  Production's are too.
- In logistics, the brandverzekering card teaser reads "Beschermt gebouwen in opbouw…",
  which is construction copy. Production's machinebreuk teaser mentions "kranen,
  graafmachines" (werf), also construction copy.
- Machinebreuk's "Mogelijke uitbreidingen" lead talks about "een sluitende
  **brandverzekering**".
- Production's recall page breadcrumb says `productie > bedrijfsschade`.

The other 13 sector frames are **unchanged**. Ask whether they will be moved to the
new template too.

## Personal insurances

Template: [`insurance-legal-aid-1345-16162.png`](assets/figma/insurance-legal-aid-1345-16162.png).
The page now has a navy hero band with the title and a 2-column intro (no photo hero),
and ends with a centred CTA band and "Onze overige persoonlijke verzekeringen".

| Frame | Insurance → slug | New sections (all copy in the texts file) |
|---|---|---|
| `1232:1159` | brand → `fire` | "Meer dan brand alleen" (6 risks) · woning vs inboedel · aanvullende waarborgen · bijzondere situaties |
| `1232:1502` | auto → `car` | basis/uitbreiden/volledig (BA → extra waarborgen → mini/volledige omnium) · **oldtimer** block |
| `1232:1702` | kunst → `art` | thuis / onderweg / tentoongesteld · 5 risks ⚠️ the risk descriptions are brand's placeholders |
| `1232:1902` | sport & event → `sport-event` | **real copy now**, so drop `stub: true` · 5 risks · sporter/organisator/annulering |
| `1249:2672` | familiale → `family` | wie is verzekerd (5) · voorbeelden (3) · aanvullende waarborgen · bijzondere situaties |
| `1249:2272` | pleziervaartuigen → `pleasure-boats` | 6 risks · "ook aan boord" (3) · aanvullende waarborgen · bijzondere situaties |
| `1345:16162` | **rechtsbijstand** → `legal-aid` *(new)* | 5 geschillen · wat wordt vergoed (3) · gekoppeld of apart ⚠️ option 2's text duplicates option 1. Janne is looking at the options. |
| `1347:17469` | **hospitalisatie** → `hospitalisation` *(new)* | 6 terugbetalingen · formule (individueel / werkgever / na loopbaan) |
| `1347:16532` | **pensioen & overlijden** → `pension-death` *(new)* | 4 pijlers · overlijden (tijdelijk / schuldsaldo / uitvaart) · bijzondere situaties |

The intro texts were shortened and split into 2 paragraphs.
Rechtsbijstand comes back (it was dropped on 2026-09-25 for lack of a frame).
Slugs for the new ones are suggestions.

The "overige" grid in every frame still lists only the original 5 and still shows the
placeholder teaser. Our code already shows the *other* insurances, so it will include
the new ones.

## Photos

The new frames use photos we don't have as files: the logistics hero, the CMR truck,
the liability handshake, the legal-aid woman signing, the contact headset photo, and
probably more in the frames we did not screenshot. Ask Janne for the originals.
`download_assets` would need more Figma calls, and we have none left this month.

## Built (2026-10-15)

- **Sector insurance detail pages.** `config/productDetails.ts`,
  `components/sectors/ProductDetail.tsx`, route `sectors/[slug]/[product]`. Copy
  is nl only (en falls back).
- **Sector overview.** `productCards: true` on construction, logistics and
  production in `config/sectors.ts` swaps the photo/text blocks for numbered
  cards (`components/sectors/SectorProducts.tsx`) linking to the detail pages,
  followed by the full business grid ("al onze verzekeringen voor ondernemers").
  The intros keep their old copy. The other 13 sectors are unchanged.
- **Business insurances.** `components/insurances/InsuranceTabs.tsx` replaces the
  stacked blocks and the anchor bar (`InsuranceAnchorBar` deleted). The intro has
  a breadcrumb. Same block config and copy, so the tabs show the existing texts.
  Goods keeps electronics in the third tab, where the frame shows a stray
  "beroepsaansprakelijkheid". The intro paragraphs keep their old copy (the CEO
  text will replace them).
- **Personal insurances.** `components/insurances/PersonalInsurancePage.tsx`
  plus `sections` per insurance in `config/insurances.ts`. The bands are `cards`,
  `spotlight` (photo plus checks on navy), `options`, `tiers` (car only) and
  `notes` (aanvullende waarborgen and bijzondere situaties). Copy is nl from the
  frames, plus en. Only the legal-aid frame was screenshotted, so the other pages
  map their text onto the same bands.
  - The spotlight photo is the old hero photo. The three new insurances have
    placeholders.
  - Art, sport & event and pleasure boats have no title above their risk cards
    in the frames, so they use "Welke risico's zijn gedekt?".
  - Art's risk cards show titles only: the frame's lines were fire's
    placeholders, as was fire's "overstroming" line.
  - Legal aid option 2 still repeats option 1's text (Janne is rewriting it).
  - Pension & death is in the home grid, header menu and "overige" grid, as a
    ninth item.
- **Contact.** "Onze kantoren" is now a map panel with pins plus the address
  list. The hero and form already matched the frame. The Europe outline is not
  delivered yet, so the panel is a plain tint with the pins placed by lon/lat.
  Warsaw links to Google Maps ("Bekijk op kaart"), not a website.
- **Home.** The ondernemer/particulier toggle is gone from the hero. Both homes
  share the business intro, and the personal home no longer shows the business
  grid.
- **Over ons.** The figures now read "3 kantoren".

Still open:
- "Goederen" → "Eigendom" on the grid?
- Target URL for "Sector catalog" in the footer.
- Will the other 13 sectors move to the new template?
- Pillar text on the business home ("transport", the Europe sentence) was
  skipped as a copy change.
- Photos for every new band, and the map artwork.
- Pre-existing overflow, not from this batch: the footer column grid at ~820px
  (about 100px wide), the header's hamburger (4px at 375), and the cookie banner
  on phones.

## Personal pages checked against the board export (2026-10-16)

The client exported the whole board as `DHONDT-2.png` (13148×32768, about 0.38× scale,
so layouts and sizes are measurable but small body text is not readable). Every personal
frame was compared with the site, and these changes were made:

- **Font sizes** from the client, read off Figma: breadcrumb 12/600, page title 45/600,
  book heading 25/600 (site-wide), button 12/500 (site-wide), card number 40, card title
  23, card text 13, photo-card title 32, checklist title 25, special-situations question
  22, navy card text 20. These apply from `lg`.
- **Hero:** the book icon hangs left of the breadcrumb and title too, and the three
  columns are equal.
- **Cards** run from the heading text to the lead's right edge; four cards (pension)
  sit in one row, and the "help" pillars are navy with a white "Wij helpen u verder" button.
- **Photo card:** about 537×378 at 1512, 150px over the photo, kept to its own height.
- **Bijzondere situaties** redrawn: the question with `<mark>` highlights and a navy
  "Aanvullende waarborgen" card with `<b>` words (fire, family, pleasure boats, pension).
- **Auto:** the three tiers are a staircase on white (pale, sky, navy), with chips.
- **Closing CTA** takes the opposite tone of the band above it (sky after the photo band).
- **"Overige"** grid: rows 1 and 3 tinted.
- **Card order** now follows the frames (fire, art, sport, family, pleasure boats,
  hospitalisation). Art, sport and pleasure boats use "Wat wordt gedekt?"; art's cards
  got their descriptions. Hospitalisation uses the legal-aid photo.
- **Still open:** legal aid's option 2 now has its own text in the frame, but the export
  is too small to read it. Needs the copy from Figma.

## Unchanged

Nieuws, Onze tools, Jobs, Solliciteren, Schadeclaim, Verzekeringen overview, the old
Aanpak (`799:1792`), the mobile frames, and 13 sector frames.

## Cached screenshots

| File | Frame |
|---|---|
| `figma/sector-logistics-1341-8900.png` | Sector overview: logistiek & transport |
| `figma/sector-logistics-cmr-1341-9278.png` | Sector detail: logistiek > CMR |
| `figma/insurance-liability-1339-5042.png` | Business insurance: aansprakelijkheid (new tab template) |
| `figma/insurance-legal-aid-1345-16162.png` | Personal insurance: rechtsbijstand (new) |
| `figma/contact-1335-1987.png` | Contact (named "Aanpak" in Figma) |

The old exports of removed or replaced frames (`insurance-liability-1254-2918`, `-goods-`,
`-vehicles-`, `-marine-`, `-transport-`, `-events-`, `-construction-`) are now
**obsolete**, and so are `sector-*` for construction, logistics and production.
