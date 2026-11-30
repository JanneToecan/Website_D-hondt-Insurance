# D'Hondt Insurance — Website

Marketing & content website for **D'Hondt Insurance**, a Belgian insurance broker
(HQ Brugge; offices in Moeskroen and Warsaw, Poland; FSMA-regulated). Multilingual,
seven languages, content in the repo.

Status: **in build.** Wireframes are in [`docs/wireframes/`](docs/wireframes/); some
detail pages (insurance detail, several sector details) are still being designed.
A text extraction of the wireframes lives in
[`docs/wireframes-analysis.md`](docs/wireframes-analysis.md) so the content/structure
doesn't have to be re-read from the images.

---

## Tech stack

| Layer | Choice | Status |
|---|---|---|
| Frontend | **Next.js 16 + React 19 + TypeScript** | ✅ |
| Styling | **Tailwind 4** | ✅ |
| i18n | **next-intl**, per-locale JSON in `apps/web/translations/` | ✅ |
| Backend | **None.** Four route handlers inside the Next app | ✅ decided 2026-08-27 |
| Admin / CMS | **None.** Content lives in the repo | ✅ decided 2026-08-27 |
| Database | **None.** Submissions are mailed and filed in SharePoint | ✅ decided 2026-08-27 |
| File storage | **SharePoint document library** (CV uploads) | ✅ decided 2026-08-27 |
| Hosting | **Combell**, Node.js instance from git | ✅ decided 2026-08-27 |
| Newsletter | External mail platform (Brevo) — owns the double opt-in | ⬜ account + keys needed |

---

## Key architecture decisions

### 1. No backend, no database, no admin (revised 2026-08-27)
The client ruled out AWS and a separate backend service. The FastAPI API, its
DynamoDB store and the auth-gated admin panel were **removed**; so was
`packages/api-client`, which existed only to share their OpenAPI contract.

What replaced them: four route handlers in the Next app itself (`app/api/*`) that
**send a mail** and **file the metadata in SharePoint** over Microsoft Graph. The
whole app deploys to a single Combell Node.js instance. See
[`docs/architecture.md`](docs/architecture.md).

**Consequence:** content is no longer editable by the client — it lives in
`config/*.ts` and `translations/*.json`, so a copy change needs a developer. That is
the real cost of dropping the admin, and it should be said out loud rather than
discovered later. A CMS can be layered back on if they change their mind.

### 2. Routing: locale + audience in the path
Format: `/{locale}/{audience}/…`
- `locale` ∈ `nl | fr | en | de | ro | pl | es`; default locale **nl**.
- `audience` ∈ `business` | `personal` (English slugs — code stays language-neutral;
  Dutch/localized labels come from translations). Default audience **business**.

Examples: `/nl/business`, `/fr/personal/verzekeringen`.
Implemented with `next-intl`: config in `src/i18n/`, locale detection/redirects in
`src/proxy.ts` (Next 16's renamed Middleware), messages in `apps/web/translations/`.
Per-language URL slugs (e.g. `/fr/entreprise`) can be layered on later via next-intl
`pathnames`.

> Convention: **all code identifiers are English**; Dutch and the other 6 languages
> live only in the `translations/*.json` files, never as code literals.

> Open detail: some pages (Jobs, Nieuws, Over ons, Contact, Schadeaangifte) may be
> audience-agnostic and could live at `/{locale}/…` instead of under an audience
> segment. To confirm with the designer.

### 3. Translations: JSON now, DB later
Seven languages: **NL, FR, EN, DE, RO, PL, ES**. A translator is already lined up.
Start with per-locale JSON files for UI strings; content translations can migrate into
the DB so staff edit them through the admin pages. Consider whether *all* content ships
in all 7 languages at launch or a core subset first (e.g. NL/FR/EN), then expand.

### 4. Forms mail first, file second
Each form posts same-origin to `/api/…`, which sends a plain-text mail to a shared
inbox and then writes a row to a SharePoint list. **The mail is mandatory; the
SharePoint write is not** — a Graph failure is logged and swallowed, because the mail
already delivered the enquiry and failing the request would make someone send their
claim twice.

Visitors never sign in. The site authenticates to Graph as itself (an Entra app
registration, client-credentials), and the secret never leaves the server.

Forms: **Schadeaangifte** (claim), **Contact**, **Job application** (with CV upload to
a SharePoint document library), **Newsletter signup** (handed to the mail platform).
reCAPTCHA is still unwired — no keys, and v2 vs v3 undecided.

---

## Sitemap (from wireframes)

| Page | Notes |
|---|---|
| Home — Ondernemer | Business homepage |
| Home — Wonen & Leven | Private homepage (shared template, different content/nav) |
| Verzekeringen (overview) | Grid of 11 categories → per-insurance **detail pages** (not yet designed) |
| Sector detail | One template, many sectors (Marine, Productie, Transport, Bouw, …); accordion sections |
| Aanpak | How we work |
| Over ons | Company story, stats, team & management |
| Digitale tools | Mobility, Mobiss, Building, Toecan, Klantenzone — mostly external portals |
| Nieuws | Article list with **search + category filters** (Insights / Nieuws & updates / Tips & advies) → article detail pages |
| Jobs | Vacancy list + detail + application form |
| Schadeaangifte | Claim submission form |
| Contact | Contact form + office locations (Brugge, Moeskroen, Warsaw) |
| Legal | Privacy, Cookies, Disclaimer, MiFID (footer) |

---

## Compliance (regulated financial sector, Belgium)
- **GDPR cookie consent** banner is mandatory.
- Legal pages: Privacy, Cookies, Disclaimer, **MiFID**; display **FSMA** number.
- reCAPTCHA on all public forms (Google terms shown in wireframes).

---

## Open questions / to decide

- [ ] **Combell specifics** — environment variables, pnpm support in their pipeline. See [`docs/hosting-combell.md`](docs/hosting-combell.md).
- [ ] **Entra app registration + SharePoint lists** — see [`docs/sharepoint.md`](docs/sharepoint.md). Until then `SHAREPOINT_MODE=off` and forms mail only. The whole flow is testable locally without it — see [`docs/go-live.md`](docs/go-live.md).
- [ ] **Newsletter provider account** — API key, list, confirmation template. The form answers 503 until then.
- [ ] **Which pages are still being designed** — insurance detail pages, remaining sector details.
- [ ] **Translation coverage at launch** — all 7 languages everywhere, or UI in 7 + content in a core subset first?
- [ ] **Default locale & fallback** behavior (assumed `nl`).
- [ ] **Audience segment scope** — do shared pages (Jobs, Nieuws, Over ons, Contact) sit under an audience path or at locale root?
- [ ] **reCAPTCHA** version (v2/v3) + keys.
- [ ] **Cookie consent / analytics** vendor.
- [ ] **External tools** — Klantenzone/MyBroker, Mobility, Mobiss, Toecan, Building: links only, or integrations?
- [ ] **Styling system** — confirm Tailwind (or other); obtain the designer's Figma/brand tokens.

---

## Repository layout
```
apps/
  web/                      The entire application (Next.js 16 + React 19 + Tailwind 4)
docs/wireframes/            Design wireframes (JPG)
docs/wireframes-analysis.md Text extraction of the wireframes (content + structure)
docs/go-live.md             Ordered checklist to put the site online
docs/architecture.md        How the app is put together
docs/hosting-combell.md     Deploying to the Combell Node.js instance
docs/sharepoint.md          Entra app registration + the SharePoint lists
docs/mail.md                How the forms send mail (Graph, as a shared mailbox) and why not Combell SMTP
docs/asset-manifest.md      Delivered photo -> master -> web path, and the Figma exports
pnpm-workspace.yaml         pnpm workspace definition
package.json                Workspace root (scripts + pinned pnpm)
```

### Working in the monorepo
- Package manager: **pnpm** (via corepack). Install everything: `pnpm install` (from root).
- Dev the site: `pnpm dev` · Build: `pnpm build` · Lint all: `pnpm lint`.
- Combell runs the root `build` then `serve` through npm; `npm run build && npm run serve`
  verifies a deploy locally, and CI (`.github/workflows/ci.yml`) does the same on every push.
- Server config (SMTP, Graph, newsletter) goes in `apps/web/.env.local`; see
  [`apps/web/.env.example`](apps/web/.env.example). None of it may be `NEXT_PUBLIC_`.
- **Next.js 16 note:** this major has breaking changes vs. earlier versions; consult the
  bundled docs in `apps/web/node_modules/next/dist/docs/` before writing App Router code.
