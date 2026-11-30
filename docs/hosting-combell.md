# Hosting on Combell

The site runs as a **Node.js instance** on Combell, deployed from a git
repository. Not shared/PHP hosting: the app needs a server for the four `/api`
form routes and for `proxy.ts`'s locale routing, so a static upload is not an
option.

## Where things stand (2026-09-30)

- Web hosting for `dhondt-insurance.com` is bought. Node.js is a **paid add-on**
  on top of it, not part of the hosting package; the **Node.js Professional**
  tier (2 vCPU / 3 GB RAM / 3 GB disk) is ordered. No instance exists yet.
- The **domain transfer** to Combell is still running. SSL cannot be issued
  until the domain points at Combell, so every lock in the panel is red for now.
  Until then the site is reachable on `dhondt-insurancecom.webhosting.be`.
- **SSH** is available but switched off. Nothing here needs it.
- **AutoGit** is available but deploys into `/www`, the PHP/static side of the
  hosting. It does not drive a Node.js instance — not used.
- Repository: `github.com/Mobility-2/Dhondt-Website`. Production branch is
  `master`; work happens on `dev`.

## What Combell needs from us

Their pipeline clones the repo, runs `build`, then `serve`. Both scripts must
exist in the **root** `package.json` — they do:

```json
"build": "npx --yes pnpm@11.10.0 install --frozen-lockfile --prod=false && npx --yes pnpm@11.10.0 --filter web build",
"serve": "node apps/web/node_modules/next/dist/bin/next start apps/web"
```

Both are written to assume **nothing** about the machine except Node and npm:

- **`build` installs first and brings its own pnpm.** Combell's own example
  `build` script is `npm ci`, which suggests the pipeline does not install
  dependencies for you, and nothing says pnpm is on the box. `npx` fetches the
  exact pnpm the lockfile was written with, so the install resolves the same as
  it does locally. Keep the version in step with `packageManager`.
- **`--prod=false`** because a pipeline that exports `NODE_ENV=production`
  would otherwise skip devDependencies, and Tailwind and TypeScript — both
  needed to build — live there.
- **`serve` does not use pnpm at all**, so starting the site never depends on a
  download. It honours `$PORT` without naming it: `next start` reads `PORT`
  from the environment and falls back to 3000. The port is chosen in Combell's
  control panel when the instance is created.

pnpm 11 needs **Node ≥ 22.13**, which is what `engines` states. `.node-version`
(24) is what CI and local development use.

## Setting it up

1. **My Products → Web hosting → Manage hosting → Node.js → Add Instance.**
2. Give it a name, pick the newest LTS Node version offered (**22.13 or
   higher**) and a port.
3. Paste the git repository URL and copy the **deploy key** Combell shows into
   GitHub → repo → Settings → Deploy keys (read-only is enough; needs admin
   rights on the repo).
4. Set the environment variables — every key in
   [`apps/web/.env.example`](../apps/web/.env.example). None of them may be
   given a `NEXT_PUBLIC_` prefix. Leave out `MAIL_TRANSPORT` (it defaults to
   `smtp` once `SMTP_HOST` is set) and use `SHAREPOINT_MODE=off` until the
   SharePoint side exists: `console`, `ethereal` and `dry-run` are refused in
   production.
5. Run the pipeline, then **Websites & SSL → connect the instance to the
   website** so it is reachable on the domain. An instance that builds but is
   not connected is running and invisible.
6. Test on the `webhosting.be` address. Once the domain transfer completes,
   enable SSL (Let's Encrypt) for `dhondt-insurance.com` and `www`.

## Still to confirm with Combell support

- **Environment variables** — whether they reach the build as well as the
  runtime. The build does not need any of them today (the secrets are only read
  inside the route handlers, at request time), so this matters only if that
  changes.
- **What the pipeline does itself** — whether it installs dependencies and
  whether pnpm is present. The scripts above work either way; the answer only
  tells us whether the `npx` detour can be dropped.
- **Persistent storage** — not needed today (nothing is written to disk; CVs go
  straight to SharePoint), but worth knowing before anything changes.

## Mail

**Not through Combell's mail server.** The domain's mail lives in Microsoft 365
and its SPF does not authorise Combell, so a Combell mailbox sends mail that is
quarantined on arrival. The forms send through Microsoft Graph as a shared
mailbox instead — see [`mail.md`](mail.md).

## Deploys

**Merge a pull request into `master`; the deploy starts by itself.**
[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) runs on every
push to `master` — which, with `master` protected, means every merged PR — and
calls a Combell **pipeline trigger**: a `POST` of `{"secret": …, "ref": "master"}`
as JSON to the trigger's unique URL. It can also be run by hand from the Actions
tab (*Run workflow*), e.g. after changing an environment variable in Combell.
`Manage hosting → Node.js → the instance → Run pipeline` still works too. There
is no preview deploy.

Setting up the trigger:

1. Combell → the Node.js instance → pipeline triggers → add one. Combell shows
   the URL and secret **once**.
2. Store them as GitHub repository secrets (Settings → Secrets and variables →
   Actions): `COMBELL_TRIGGER_URL` and `COMBELL_TRIGGER_SECRET`. Anyone holding
   both can deploy, so they go nowhere else — no screenshots, no chat, no docs.
3. If either leaks, delete the trigger in Combell, create a new one and replace
   both secrets.

What stands in for the preview is CI.
[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs on pull requests
into `master` only: install, lint, then the root `build` and `serve` scripts
through npm, exactly as Combell calls them, followed by a request to the running
site. A red check means the pipeline would have failed or served nothing — do
not merge.

It does not run on pushes to `dev` or `master`. `master` is protected (GitHub →
Settings → Branches / Rulesets): changes only arrive through a pull request, the
`build` check must pass, and the branch must be up to date with `master` before
merging — so the code that lands is exactly the code CI built.

The same check locally:

```bash
pnpm lint
npm run build    # exactly what Combell runs, install included
npm run serve    # PORT=4000 npm run serve to pick the port
```
