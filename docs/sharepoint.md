# SharePoint filing (Microsoft Graph)

Every form submission is mailed to a shared inbox **and** filed as a row in a
SharePoint list; job applications additionally upload the CV to a document
library.

**Visitors never sign in to anything.** The site authenticates as itself using
an Entra ID *app registration* and the client-credentials flow, then writes on
the visitor's behalf. There is no Microsoft redirect, no popup, no consent
screen — the form posts to `dhondt-insurance.com` exactly as it always did.

## 1. App registration

In the Entra admin centre → **App registrations → New registration**. No
redirect URI is needed (there is no interactive sign-in).

Then:

- **Certificates & secrets** → new client secret. Copy it immediately; it is
  shown once. Note the expiry — **the forms stop filing when it lapses**, so put
  the date in a calendar.
- **API permissions** → Microsoft Graph → *Application* permissions →
  `Sites.Selected` → grant admin consent.

> Use `Sites.Selected`, not `Sites.ReadWrite.All`. The latter gives the website
> write access to **every** SharePoint site in the tenant. `Sites.Selected`
> grants nothing until an admin explicitly grants this app access to the one
> site, which is what we want.

Granting the site (run once, as an admin, e.g. in Graph Explorer):

```http
POST /v1.0/sites/{siteId}/permissions
{
  "roles": ["write"],
  "grantedToIdentities": [
    { "application": { "id": "{clientId}", "displayName": "D'Hondt website" } }
  ]
}
```

That gives `MS_TENANT_ID`, `MS_CLIENT_ID` and `MS_CLIENT_SECRET`.

## 2. Finding the IDs

```http
GET /v1.0/sites/dhondtinsurance.sharepoint.com:/sites/Website
      → id                → SHAREPOINT_SITE_ID
GET /v1.0/sites/{siteId}/lists
      → id per list       → SHAREPOINT_{CLAIMS,CONTACT,JOBS}_LIST_ID
                            (JOBS is the applications list; Combell truncates
                            variable names longer than 30 characters)
GET /v1.0/sites/{siteId}/drives
      → id of the CV library → SHAREPOINT_CV_DRIVE_ID
```

## 3. The lists

Create three lists and add the columns below. **Every column must be
single-line text** except where noted, and the code writes to a column's
*internal* name, which is not always what the header shows — a column created as
"E-mail" may be internally `E_x002d_mail`. Read the real names with:

```http
GET /v1.0/sites/{siteId}/lists/{listId}/columns?$select=name,displayName
```

If an internal name differs from what the route sends, rename the column in
`app/api/*/route.ts` — that is the one place each mapping lives.

`Title` already exists on every list and holds the reference (`SC-…`, `CT-…`,
`SOL-…`).

| List | Columns beyond `Title` |
|---|---|
| Claims | `Company`, `Sector`, `Vat`, `Street`, `PostalCode`, `City`, `InsuredFirstName`, `InsuredLastName`, `Email`, `Phone`, `Message` *(multi-line)*, `Locale` |
| Contact | `FirstName`, `LastName`, `Email`, `Phone`, `Company`, `Activity`, `Vat`, `Street`, `PostalCode`, `City`, `Message` *(multi-line)*, `AttachmentNames` *(multi-line, plain text)*, `Locale` |
| Applications | `FirstName`, `LastName`, `Email`, `Phone`, `VacancyKey`, `AvailableFrom`, `Street`, `PostalCode`, `City`, `HighestDiploma`, `Motivation` *(multi-line)*, `CvUrl` *(hyperlink or text)*, `Locale` |

`VacancyKey` holds the **English slug** from
`config/jobs.ts`, not the Dutch label — the site serves seven languages, so a
localized label would make the list unfilterable. `VacancyKey` is `spontaan` for
a spontaneous application.

The Claims list's `Sector` column now holds the claimant's **main activity**
("Hoofdactiviteit") as free text. The claim frame of 2026-10-16 replaced the
sector dropdown with a plain field, and the column kept its name so the list
needs no change. Since then only the name, e-mail, phone and description are
required; the business and address columns may be empty.

`AttachmentNames` lists the contact form's file names, comma-separated. The files
themselves are only on the mail; find it by the reference in `Title`. Multi-line
because five long file names can pass the 255-character limit of a single line.
Not `Attachments`: every SharePoint list already has a hidden built-in column
by that name (list-item attachments), so SharePoint refuses it.

## 4. Switching it on

`SHAREPOINT_MODE` has three settings:

- **`off`** — send the mail, skip the Graph write. The safe production default
  until the app registration and the lists exist; the mail carries every field,
  so nothing is lost meanwhile.
- **`dry-run`** — log the exact list and columns that *would* be written, and
  save CVs to `.sharepoint-dryrun/`. **Development only** (the app refuses it
  when `NODE_ENV=production`). Use it to check the column mapping below against
  what the routes actually send *before* building the lists — see
  "Testing it locally" in [`go-live.md`](go-live.md).
- **`live`** — write for real.

Set `live` once step 3 is done, then submit one test form per type and confirm a
row appears.

## Behaviour when Graph fails

A failed Graph call is **logged and swallowed** — the request still succeeds and
the visitor still sees their reference. This is deliberate: the mail already
delivered the submission to a person, so losing the row loses the record but not
the enquiry, whereas returning an error would make someone send their claim
twice. Watch the instance logs for `SharePoint filing failed`.

## CV uploads

- Max **4 MB**, enforced in the browser and again in the route (Graph's simple
  upload caps there).
- Accepted: PDF, DOC, DOCX, RTF, TXT.
- Stored as `{reference}-{original filename}` so two applicants who both attach
  `cv.pdf` do not collide, and the row's `CvUrl` links to it.
- The CV is **also** attached to the mail, so HR can open it from the inbox
  without following a link — and so a failed upload still delivers the CV.
