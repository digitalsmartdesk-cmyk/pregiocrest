# Pregio Crest website

Production website for Pregio Crest, Signature Real Estate. Built from the approved design handoff in
[`docs/handoff/`](docs/handoff/HANDOFF.md).

- **Next.js 16** (App Router, TypeScript, server components and server actions)
- **Keystatic** CMS: the team edits homes, reports, founders, site settings and legal text at `/keystatic`, with no developer
- Design system ported as-is from the handoff (`styles/site.css`), fonts via `next/font`, images via `next/image`

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in AUTH_SECRET at least
npm run dev                  # http://localhost:3000, CMS at http://localhost:3000/keystatic
```

| Command | What it does |
|---|---|
| `npm run build && npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (signing, member register, content rules) |
| `npm run check:gating -- <url>` | Fetches `/collection` and every property page as a visitor and fails if any members-only value is in the HTML/RSC payload (HANDOFF §10) |
| `npm run members -- list` | Private Circle requests and members |
| `npm run members -- approve <email> ["Name"]` | Approve a request; the member can then sign in |
| `npm run members -- revoke <email>` | Revoke; takes effect on their next page load |

## Design preview on GitHub Pages

`npm run build:preview` exports a static copy of the public pages to `out/` for design review. The workflow in
`.github/workflows/pages-preview.yml` publishes it to https://digitalsmartdesk-cmyk.github.io/pregiocrest/ on every push.
In **Settings → Pages**, set **Source** to **GitHub Actions** once.

The preview has no server, so: nobody can sign in and no members-only data is in the build; forms show a
"design preview" notice instead of submitting; report downloads, the CMS editor and the sign-in link page are left out;
every page is `noindex` and `robots.txt` blocks crawling. It is not the production site.

## Routes

| Route | Source |
|---|---|
| `/` | `app/(site)/page.tsx` |
| `/collection`, `/collection/[slug]` | Server-gated grid and property template (`noindex`) |
| `/advisory`, `/our-standard`, `/research`, `/owners`, `/about`, `/private-circle`, `/contact` | One page each, ported from `docs/handoff/design/*.dc.html` |
| `/privacy`, `/terms`, `/disclaimer` | `wrap-narrow` text pages; copy edited in the CMS (Legal pages) |
| `/members/sign-in`, `/members/verify` | Passwordless sign-in (not in the design; built in the forms' style) |
| `/api/reports/[id]` | Report PDF, only via a short-lived signed URL |
| `/keystatic` | CMS editor |

## How the non-negotiable rules are enforced

- **No prices.** There is no price field in the CMS schema; every card and page renders "Price on request". `tests/content.test.ts` fails if a price-like or address-like field appears in a home.
- **No exact addresses.** Only `locationArea` exists, and it is members-only.
- **Gating on the server.** `lib/content.ts` builds the public view of a home from an allow-list (`toPublicProperty`), so a new CMS field is private by default. Members-only fields are only read when `getCurrentMember()` returns an approved member. Visitors get blurred placeholder bars, never the real text, in both the HTML and the RSC payload. Verified by `npm run check:gating`.
- **Membership by request.** The Private Circle form creates a *pending* member; an admin approves with `npm run members -- approve`. Sign-in is an emailed one-time link (15 minutes, single use, behind a button so mail scanners can't use it up). Session cookie: signed, `httpOnly`, `secure` in production, `SameSite=Lax`, 30 days; the register is re-checked on every request.
- **Forms (DPDP Act 2023).** Five forms, each with an unticked required consent checkbox (purpose wording from the design, `lib/consent.ts`), the privacy notice, a honeypot, zod validation on the server, rate limiting (per email, and per IP behind a trusted proxy) and a stored consent record (timestamp, form, purpose text, privacy-notice version, IP, user agent). Confirmations replace the form in place with `role="status"`; errors show in place. No pop-ups.
- **Report downloads.** After the form, the page shows links signed for 15 minutes (48 hours in the email). PDFs live in `private/reports/`, never in `public/`.

## Content (CMS)

All content is JSON in `content/`, validated by the schema in `keystatic.config.ts`:

| CMS section | Files |
|---|---|
| Homes (Signature Collection) | `content/properties/<slug>.json` |
| Research reports | `content/reports/<id>.json`; PDFs uploaded into `private/reports/` |
| Founders | `content/founders/*.json`; portraits into `public/assets/img/founders/` |
| Collection settings, Site settings, Legal pages | `content/collection.json`, `content/site.json`, `content/legal.json` |
| Page titles and descriptions | `content/seo.json` (developer-edited) |

Text in `[square brackets]` renders as a gold placeholder highlight until real text replaces it. The sample homes are marked
"Sample entry"; while any published home is a sample, the Collection shows the "Sample entries shown" note.

**In production** the editor needs Keystatic's GitHub mode: set `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=owner/repo`, then open
`/keystatic` once to create the Keystatic GitHub App, which supplies `KEYSTATIC_GITHUB_CLIENT_ID`,
`KEYSTATIC_GITHUB_CLIENT_SECRET` and `KEYSTATIC_SECRET`. Each save is a commit, which redeploys the site. Without those
variables, `/keystatic` returns 404 in production.

## Data storage

Submissions, consent records, the member register and used sign-in tokens are written by `lib/store.ts` to `DATA_DIR`
(default `.data/`, git-ignored, files created `0600`). This needs a **persistent, private disk** (a VM or container
with a volume). On a serverless host such as Vercel the filesystem is not persistent: replace the functions in
`lib/store.ts` with a database adapter (e.g. Postgres) with the same signatures. The rate limiter (`lib/rate-limit.ts`) is
in memory per instance; use a shared store if running several instances.

## Email

`lib/mail.ts` sends through the Resend HTTP API when `RESEND_API_KEY` is set (acknowledgement to the visitor, notification
to `TEAM_EMAIL`). Without a key, emails are printed to the server log, which is also how sign-in links appear in
development.

## Open decisions (HANDOFF §2)

Built on the handoff's stated defaults; confirm with the client:

1. **CMS vendor**: Keystatic (git-based, no extra account). Sanity or another headless CMS can replace `lib/content.ts` behind the same functions.
2. **Form destination**: email via Resend to `TEAM_EMAIL`. A CRM hook would go in `app/actions.ts` next to `notifyTeam`.
3. **Member sign-in**: passwordless email link (as suggested).
4. **Hosting and region**: any Node host near India. If serverless, swap the data store first (see above).

## Content the client still owes

See HANDOFF §9. Every gap is visible on the site as a gold `[placeholder]`. Legal text, the privacy email and the
Grievance Officer are needed before launch. The sign-in page's consent and email wording is new (that page was not
designed) and should go to counsel with the rest.
