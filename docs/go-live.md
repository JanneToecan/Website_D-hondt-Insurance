# Go-live checklist

Ordered. Each step says **who** does it and how to know it worked.
Deeper detail lives in [`hosting-combell.md`](hosting-combell.md) and
[`sharepoint.md`](sharepoint.md); this is the running order.

The site can go live **before** SharePoint exists — with `SHAREPOINT_MODE=off`
the forms mail every field to the shared inboxes and simply skip the filing step.
Do not block launch on step 3.

---

## 1. Combell — create the instance · *you*

- [ ] **My Products → Web hosting → Manage hosting → Node.js → Add Instance.**
- [ ] Node version **≥ 22.13** (newest LTS offered), note the port you pick.
- [ ] Paste the git repo URL; add the deploy key Combell shows to the repo
      (read-only is enough). Branch: `master`.
- [ ] Run the pipeline once. It must find `build` and `serve` in the **root**
      `package.json` — both are there.
- [ ] **Connect the instance to a website backend** so it answers on the domain.
      An instance that builds but is not connected is running and invisible.

**Ask Combell support first** — undocumented and all three matter:
- [ ] Where environment variables are set, and whether they reach the *build* as
      well as the runtime. If secrets cannot be set outside the repo, stop: the
      Graph secret and SMTP password must not be committed.
- [ ] Does the pipeline install dependencies itself, and is **pnpm** present?
      Not blocking: the root `build` installs with its own pinned pnpm either way.
- [ ] Persistent storage — not needed today, worth knowing.
- [ ] **Can the pipeline be triggered automatically** (webhook or API)? Until
      then a deploy is: merge to `master`, click Run pipeline.

**Done when:** the domain serves the Dutch homepage over HTTPS.

## 2. Mail — make the forms deliver · *you + D'Hondt IT*

- [ ] Create/choose a mailbox on the hosted domain for outgoing mail.
- [ ] Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`.
      `MAIL_FROM` **must** be an address on that domain or Combell will refuse to
      relay it.
- [ ] Confirm the three inboxes exist and someone reads them:
      `CLAIMS_INBOX`, `CONTACT_INBOX`, `APPLICATIONS_INBOX`.
- [ ] Check SPF (and DKIM if Combell offers it) for the domain — without them the
      mails land in spam, which looks identical to "the form is broken".

**Done when:** a test submission of each of the three forms arrives, and hitting
reply in the inbox addresses the visitor.

> At this point the site is **live and functional**. Everything below is the
> filing layer.

## 3. SharePoint — file the metadata · *D'Hondt IT (needs a tenant admin)*

Full detail in [`sharepoint.md`](sharepoint.md).

- [ ] Entra **app registration**; create a client secret and **record its expiry
      date in a calendar** — filing stops silently when it lapses.
- [ ] Graph **application** permission `Sites.Selected`, admin-consented.
      **Not `Sites.ReadWrite.All`** — that grants write access to every
      SharePoint site in the tenant.
- [ ] Grant this app `write` on the one site (`POST /sites/{siteId}/permissions`).
- [ ] Create three lists + a CV document library with the columns listed in
      `sharepoint.md`, then read back the **internal** column names.
- [ ] Fill in `MS_*`, `SHAREPOINT_SITE_ID`, the three list IDs and
      `SHAREPOINT_CV_DRIVE_ID`.
- [ ] Set `SHAREPOINT_MODE=live` and redeploy.

**Done when:** one test submission per form produces a row, and a test
application's CV appears in the library with the row's `CvUrl` pointing at it.

**If a row does not appear:** the submission is not lost. Graph failures are
logged and swallowed on purpose so a visitor is never told their claim failed
when the mail already went. Look for `SharePoint filing failed` in the instance
logs — it is usually an internal column name that differs from the header.

## 4. Newsletter — *marketing decision, then you*

The form answers **503 until this is done**, deliberately: telling someone to
check their inbox when no mail is coming is worse than an error.

- [ ] Pick the platform and open the account (wired for **Brevo**; swapping means
      changing one function in `app/api/newsletter/route.ts`).
- [ ] Create the contact list and the double opt-in confirmation template.
- [ ] Set `NEWSLETTER_API_KEY`, `NEWSLETTER_LIST_ID`, `NEWSLETTER_TEMPLATE_ID`,
      `NEWSLETTER_REDIRECT_URL`.

**Done when:** subscribing sends a confirmation mail, and the unsubscribe link in
it works.

## 5. Before announcing · *you*

- [ ] CI is green on `master` — it runs the same `build` and `serve` Combell
      does. Locally: `pnpm lint && npm run build && npm run serve`.
- [ ] Submit every form on the live domain, in Dutch **and** one other locale.
- [ ] Check the CV upload with a real PDF, and confirm a >4 MB file is refused
      with a message rather than failing silently.
- [ ] Send the contact form with a few attachments totalling over 3 MB (photos
      from a phone): proves `Mail.ReadWrite` and that Combell's proxy accepts a
      ~14 MB request body.
- [ ] Legal pages reachable in the footer: Privacy, Cookies, Disclaimer, MiFID,
      and the **FSMA number** displayed.
- [ ] Cookie banner still appears and can be accepted/refused (it stays — see below).
- [ ] Redirects from the old site, if there is one.
- [ ] **Footer social links are `href="#"` placeholders** (`Footer.tsx`) — fill in
      the real Facebook / Instagram / LinkedIn URLs or hide the icons.

---

## Still undecided

- **Cookie policy corrected 2026-08-27 — tell Janne, it is no longer her text.**
  The imported paragraph said *"Wij maken gebruik van Google Analytics"*. This
  site loads no analytics, so it was publishing an untrue claim about visitors'
  data. `Legal.cookies.sections.analytics` now states that no analytical cookies
  are used and that consent would be asked first — reusing the `tracking`
  section's own *"Momenteel gebruiken wij geen …"* wording rather than drafting
  a new legal claim. The dropped sentence also asserted that anonymised
  analytics *"mogen wij zonder toestemming plaatsen"*; Belgian DPA and EDPB
  guidance has moved away from that, so it should not come back unexamined.

  **If analytics is ever added**, this paragraph must change back *and* the
  script must be gated on `lib/consent.ts` — which today records a choice that
  **no script reads**. Adding a tag without wiring that check would load it for
  people who clicked refuse, which is a real violation unlike anything here now.

  Everything else in the imported text checks out against this site: `tracking`
  already says none are used, `preference` describes the `NEXT_LOCALE` language
  cookie we do set, `acceptOrRefuse` describes the banner that exists, and the
  privacy page's `socialMedia` section is hedged ("die mogelijk op onze website
  staat") — there are no social SDKs or share widgets loading.

- **Cookie banner — kept, for Janne to review once a first version is live**
  (decided 2026-08-27). The site sets exactly one cookie, `NEXT_LOCALE`, a
  language preference, and loads no analytics or marketing, so the banner
  currently gates nothing and is over-cautious rather than wrong.

  It stays because removing it buys little and costs something: it is already
  built and translated in all seven languages, and it has to exist again the day
  analytics is added. If it is ever removed, two things go with it — the
  `/cookies` page must be rewritten to describe the one language cookie, and the
  `/tools` YouTube embeds must become click-to-load, since an embedded player
  that contacts Google on page load is the one thing here that would genuinely
  need consent.
- **reCAPTCHA.** Unwired — no keys, and v2 vs v3 undecided. The forms have no
  spam protection at all today; worth deciding before the claim form is
  publicised.
- **Content editing.** There is no admin any more: copy lives in `config/*.ts`
  and `translations/*.json`, so a wording change needs a developer. Make sure
  D'Hondt know this before launch rather than after.

---

## Testing it locally (no Combell, no SharePoint)

The whole submission flow runs on a laptop with **no accounts and nothing
installed** — no Docker, no Mailpit, no Microsoft tenant. Two dev-only settings
do it, and the app **refuses to start a request with either of them when
`NODE_ENV=production`**, so they cannot quietly follow the code to the server.

```bash
cp apps/web/.env.example apps/web/.env.local   # defaults are already the dev ones
pnpm dev
```

`apps/web/.env.local` needs only:

```ini
MAIL_TRANSPORT=console      # render the mail instead of sending it
SHAREPOINT_MODE=dry-run     # log the row instead of writing it
```

Then fill in a form at `http://localhost:3000/nl/contact` (or `/nl/claim`,
`/nl/jobs`) and watch the terminal:

- **The mail** is printed in full — To, Reply-To, Subject, every field, the
  message body — and written to `.mail-preview/` as the rendered message plus any
  attachment as a real openable file.
- **The SharePoint row** is printed as `column : value` under the list it would
  be written to, so the column mapping can be checked against
  [`sharepoint.md`](sharepoint.md) *before* anyone builds the lists.
- **A CV** is saved to `.sharepoint-dryrun/` so it can actually be opened. Both
  directories are gitignored.

`MAIL_TRANSPORT=ethereal` is the middle step when you want a genuine SMTP round
trip without a mailbox: nodemailer creates a throwaway inbox and prints a URL to
read the message on. Needs network, no signup.

### What this proves, and what it does not

Verified locally on 2026-08-28, all four routes:

| Works | Still needs the real thing |
|---|---|
| Field mapping, both mail and SharePoint columns | That the SharePoint **internal column names** match |
| Reference generation (`SC-…`, `CT-…`, `SOL-…`) | That Combell's SMTP relays `MAIL_FROM` |
| CV upload: base64 round trip is **byte-identical** | That Graph accepts the payload |
| Validation: 422 missing fields, 422 no consent, 415 wrong CV type, 413 >4 MB, 400 bad JSON | SPF/DKIM, i.e. whether mail lands in inbox or spam |
| Newsletter answering 503 while unconfigured | The provider actually sending the opt-in mail |

So local testing settles **our** side of the contract. It cannot settle theirs —
which is fine, because those are exactly the steps above that need the access you
are waiting on.
