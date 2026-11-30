# D'Hondt Insurance — project conventions

Durable, cross-device project guidance. Lives in the repo (not machine-local memory)
so it applies on every device and for every contributor. See also
[`docs/architecture.md`](docs/architecture.md), [`README.md`](README.md), and
[`apps/web/AGENTS.md`](apps/web/AGENTS.md) (Next.js 16 rule).

## There is no backend (decided 2026-08-27)
The client ruled out AWS and a separate API service. `apps/api` and
`packages/api-client` are gone, along with the admin panel and the database.
- The **only** server-side code is `apps/web/src/app/api/*` — four route handlers that
  mail a submission to a shared inbox and file its metadata in SharePoint via Graph.
- Everything under `apps/web/src/lib/server/` is `import "server-only"`. Keep it that
  way: it holds the SMTP password and the Graph client secret, and a
  `NEXT_PUBLIC_` prefix on any of it would inline the value into the browser bundle.
- **Visitors never authenticate.** The site talks to Graph as itself
  (client-credentials). Never introduce a user-facing Microsoft sign-in.
- **The mail is mandatory, the SharePoint row is not.** A Graph failure is logged and
  swallowed so a visitor is not told their claim failed when it was already delivered.
- Hosting is a **Combell Node.js instance**; the root `package.json` must keep both
  `build` and `serve`. The app is not statically exportable (`proxy.ts` + the API
  routes). See [`docs/hosting-combell.md`](docs/hosting-combell.md) and
  [`docs/sharepoint.md`](docs/sharepoint.md).

## Code identifiers are English-only
Never use Dutch (or any natural language) as code identifiers, enum values, config
keys, URL slugs, or param values — use English. The site serves 7 languages; localized
text lives **only** in `apps/web/translations/*.json` as values, never as code literals.
Example: insurance slug `liability`, not `aansprakelijkheid`.

## i18n (next-intl)
- Locales: `nl fr en de ro pl es`; default + content language is **nl**. Audiences:
  `business | personal`. Routing: `/{locale}/{audience}/…`.
- Author content in **nl** and **en** only. `src/i18n/request.ts` deep-merges the
  default locale (nl) under every locale, so untranslated keys fall back to Dutch
  instead of leaking raw key paths. The translator fills fr/de/ro/pl/es incrementally.

## Images / photo assets
- **Masters** (full-res originals from the designer): `docs/assets/photos/` —
  gitignored (too large for git), kept locally as the quality source.
- **Web versions**: `apps/web/public/images/<page>/…` — optimized WebP (q88, max
  3200px wide), committed. Folders use the site's English slugs; filenames slugified.
- **Mapping**: [`docs/asset-manifest.md`](docs/asset-manifest.md) maps every delivered
  filename → master → web path. Regenerate/extend it when a new photo batch arrives.
- Render photos with `components/ui/Photo.tsx` (next/image + arch masks), not raw `<img>`.

## Design / styling
- Brand palette in `apps/web/src/app/globals.css` was **sampled from Janne's
  wireframes** (navy `#0e1446`, sky `#c3e4f7`, pale cell `#e6f3fb`) — treat as
  provisional until replaced by exact Figma tokens.
- To get authoritative tokens/assets: connect the **Figma MCP** — the official
  `figma` plugin, enabled in `.claude/settings.local.json`. Since plugin v2.2.x it
  talks to Figma's **remote** server (`https://mcp.figma.com/mcp`), so the Figma
  desktop app and the old Dev Mode server on `127.0.0.1:3845` are **not** needed.
  It authenticates over OAuth: start a fresh session (plugin MCP servers load at
  startup), then `/mcp` → authenticate `figma` in the browser.
- **Mind the read rate limit.** Starter plans and View/Collab seats get only
  **6 read tool calls per month**; Dev/Full seats on paid plans get per-minute
  limits instead. A four-frame pull plus a `get_metadata` dump is ~5–9 calls, so
  on a Starter allowance one pull can spend the month. Batch what you need in one
  go and cache it in `docs/assets/figma/` — that is why the exports are committed.
- Recurring motifs: 📖 `SectionHeading` book icon; arch/quarter-circle image masks;
  pill buttons; the `Logo` split-bar wordmark.
