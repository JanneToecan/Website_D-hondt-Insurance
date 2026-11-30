# Mail — how the forms send

Every form submission is mailed to a shared inbox; that mail **is** the
delivery, so it has to arrive. This page is about the sending side.

## Why not Combell's mail server

`dhondt-insurance.com` receives and sends its mail through **Microsoft 365**.
The domain's DNS says so (checked 2026-09-30):

- MX points at Outlook.
- SPF authorises Microsoft, Exclaimer, Postmark — and ends in `-all`.
- DMARC is `p=quarantine` with strict SPF alignment.

A mailbox created in Combell's e-mail hosting works — you can log in and send —
but Combell is not in that SPF record, so anything it sends as
`@dhondt-insurance.com` is treated as forged and quarantined. The form reported
success while nothing reached the inbox. Do not use `smtp-auth.mailprotect.be`
for a `dhondt-insurance.com` sender unless the domain's SPF and DKIM are
extended to cover Combell.

## What is used instead: Graph, as a shared mailbox

`MAIL_TRANSPORT=graph` sends through Microsoft Graph as the website's app
registration — the same one SharePoint filing uses. No mailbox password is
involved, which matters twice over: a **shared mailbox** has none (and needs no
licence), and Microsoft has been closing password logins to SMTP.

### What D'Hondt IT sets up

1. A **shared mailbox**, e.g. `website@dhondt-insurance.com`.
2. An **app registration** in Entra ID with a client secret (the one from
   [`sharepoint.md`](sharepoint.md) if it already exists). Note the secret's
   expiry: **the forms stop sending when it lapses.**
3. Graph **application** permissions, admin-consented:
   - `Mail.Send`
   - `Mail.ReadWrite` — needed only when a mail's attachments total 3 MB or
     more (a large CV, or contact-form attachments, which may total 10 MB):
     Graph will not accept those in a single request, so they go through a
     draft. Without it, those submissions fail while smaller ones work.
4. A **restriction to that one mailbox.** On their own these permissions cover
   every mailbox in the tenant. Scope them with an application access policy
   (Exchange Online PowerShell):

   ```powershell
   New-ApplicationAccessPolicy -AppId <client id> `
     -PolicyScopeGroupId website@dhondt-insurance.com `
     -AccessRight RestrictAccess `
     -Description "Website may only send as the website mailbox"
   ```

   `-PolicyScopeGroupId` takes a mail-enabled security group; put the shared
   mailbox in one. The policy can take up to an hour to apply.

### What is set on the Combell instance

| Key | Value |
|---|---|
| `MAIL_TRANSPORT` | `graph` |
| `MAIL_FROM` | `D'Hondt Insurance <website@dhondt-insurance.com>` — the shared mailbox |
| `MS_TENANT_ID` | from the app registration |
| `MS_CLIENT_ID` | from the app registration |
| `MS_CLIENT_SECRET` | the client secret |
| `CLAIMS_INBOX`, `CONTACT_INBOX`, `APPLICATIONS_INBOX` | the receiving inboxes |

The `SMTP_*` keys are not read in this mode. Run the pipeline after changing
variables — the app reads them when it starts.

## When it fails

The visitor only ever sees a generic failure; the reason is in the instance log
after `Contact mail failed` / `Claim mail failed` / `Application mail failed`.

| Log says | Meaning |
|---|---|
| `MS_TENANT_ID is not set` (or another key) | Variable missing, or added after the last pipeline run |
| `Graph token request failed (401)` | Wrong client ID or secret, or the secret expired |
| `Graph /users/…/sendMail failed (403)` … `Access is denied` | `Mail.Send` not granted or not admin-consented, or the access policy excludes this mailbox |
| `Graph /users/… failed (404)` | `MAIL_FROM` is not a mailbox in the tenant |
| `Graph /users/…/messages failed (403)` on a large CV only | `Mail.ReadWrite` is missing |

## SMTP is still there

`MAIL_TRANSPORT=smtp` (the default once `SMTP_HOST` is set) sends through any
SMTP server with a username and password — useful for a provider the domain
already authorises, such as Brevo's SMTP relay. For Microsoft 365 it needs a
**licensed** mailbox with authenticated SMTP enabled and no MFA on it, which is
why Graph is preferred.
