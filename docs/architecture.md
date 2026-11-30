# Architecture

**One Next.js app, no separate backend.** Rewritten 2026-08-27 after the client
ruled out AWS and a standalone API service. The previous FastAPI backend, its
DynamoDB store and the auth-gated admin panel are gone; `docs/backend-plan.md`
described them and was deleted with them (recoverable from git history).

---

## Shape

```
Website-Dhondt/
├── apps/
│   └── web/            # Next.js 16 — the entire application
├── docs/
└── README.md
```

Still a monorepo only because `apps/web` is the one app in it. `apps/api` and
`packages/api-client` are gone: there is no second service to share a contract
with, so the wire types are hand-written in `lib/api/types.ts` instead of being
generated from an OpenAPI schema.

## Where the work happens

```
apps/web/src/
├── app/
│   ├── [locale]/               # nl | fr | en | de | ro | pl | es
│   │   ├── [audience]/         #   business | personal
│   │   │   ├── insurances/
│   │   │   └── sectors/[slug]/
│   │   ├── about/ approach/ claim/ contact/ jobs/ news/[slug]/
│   │   ├── newsletter/ tools/
│   │   └── cookies/ disclaimer/ mifid/ privacy/
│   └── api/                    # the ONLY server-side code
│       ├── claims/  contact/  applications/  newsletter/
├── components/                 # one folder per page/feature + ui/ and layout/
├── config/                     # language-neutral structure (sectors, jobs, tools)
├── i18n/                       # next-intl routing + request config
├── lib/
│   ├── api/                    # client transport + wire types (browser side)
│   ├── forms/                  # useSubmission — the shared form state machine
│   └── server/                 # mail, Graph/SharePoint, env  ← server-only
├── translations/               # nl fr en de ro pl es
└── proxy.ts                    # next-intl locale routing (Next 16's middleware)
```

**The `lib/server` boundary is the important one.** Every file there starts with
`import "server-only"`, so importing one from a client component is a build
error rather than a leaked credential. Nothing in it is `NEXT_PUBLIC_`.

---

## How a form submission works

```
browser  ──POST /api/claims──▶  route handler  ──SMTP──▶  shared inbox
 (same origin, no CORS)              │
                                     └──Graph──▶  SharePoint list  (+ CV to a
                                                                    document library)
```

The visitor never authenticates and never sees Microsoft. The Graph credential
is an **app registration** — a machine identity for the site itself, using the
client-credentials flow — and it lives only in the server's environment.

Two rules the routes follow:

1. **The mail is mandatory; the SharePoint row is not.** The mail is what
   actually delivers the enquiry to a person, so a mail failure returns an error
   and the visitor is told. A Graph failure is logged and swallowed — losing the
   record is recoverable because the mail still carries every field, whereas
   failing the request would make someone re-send a claim they already sent.
2. **Nothing is stored by the site.** There is no database. That is why the
   admin panel could be deleted outright and why the newsletter's double opt-in
   had to move to a mail platform: opt-in needs somewhere to keep a pending
   subscriber, and there is nowhere.

## Content

All content is in the repo, not a CMS. Language-neutral structure lives in
`config/*.ts`; the Dutch and English copy lives in `translations/*.json` under
namespaces addressed by those keys (`SectorDetail.<key>`, `Jobs.vacancies.…`).
`i18n/request.ts` deep-merges nl under every locale, so an untranslated key
falls back to Dutch rather than leaking a raw key path.

This is why removing the backend cost no content: none of it was ever in a
database. The one thing genuinely lost is the client's ability to edit copy
themselves — that now needs a developer, or a CMS decision later.

## Hosting

Combell Node.js instance, deployed from git. See
[`hosting-combell.md`](hosting-combell.md) for the pipeline and
[`sharepoint.md`](sharepoint.md) for the Graph app registration.

The app is **not** statically exportable: `proxy.ts` does locale routing and the
four `/api` routes need a server. A static export would mean giving up both.
