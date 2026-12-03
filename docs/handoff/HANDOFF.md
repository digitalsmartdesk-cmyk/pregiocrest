# Pregio Crest website: build handoff

This package turns the approved design into a production website. The design is the source of truth for **layout, copy and visual style**. This document says how to build it, and lists what the design cannot show: data gating, form handling, the CMS and the legal requirements.

Original client brief: `brief/original-brief.md`.

---

## 1. What's in this package

| Path | What it is |
|---|---|
| `design/*.dc.html` | One file per page, plus `Header` and `Footer` components. These hold the exact markup, copy and inline styles. |
| `design/canvas.json` | The design canvas index: page list and the SEO and team notes. |
| `assets/css/site.css` | Shared design tokens and component classes used by every design file. |
| `assets/img/*.jpg` | **Placeholder** landscape illustrations, to be replaced with commissioned photography. |
| `assets/brand/logo.png` | Transparent logo for light backgrounds. |
| `assets/brand/logo-reversed.png` | Ivory-lettered logo for the green footer. |
| `assets/brand/source/` | The client's original logo, badge and banner. The banner is **not used**: its categories (Commercial, Industrial…) conflict with the brief's focus. |
| `content/*.json` | Starter content, shaped for a CMS: collection, reports, founders, site settings and SEO. |

### Reading a `.dc.html` design file

These files use a small templating format. Read them as a component spec, not as production code:

- `<x-dc>…</x-dc>` holds the page markup. `<helmet>` holds the font link and a few page-specific styles.
- `{{name}}` is a value from `renderVals()` in the `<script type="text/x-dc">` block at the bottom of the file.
- `<sc-for list="{{items}}" as="item">` is a loop. `<sc-if value="{{flag}}">` is a conditional.
- `<dc-import name="Header" active="collection">` mounts `Header.dc.html` with prop `active`.
- `onClick="{{fn}}"` / `onSubmit="{{fn}}"` are React-style event bindings.
- `data-props` declares design-time tweaks. Example: `memberView` on the Collection page previews the signed-in member state.
- Links such as `href="Collection.dc.html"` map to the routes in §3.

Port the markup into real components. Keep the copy **word for word** unless the client changes it.

---

## 2. Stack

The brief left the deliverable open: one HTML file, Next.js, WordPress or Webflow. Its hard requirement is that **the team can update the Collection and Research pages without a developer**.

**Default (use unless the client says otherwise):**
- **Next.js (App Router, TypeScript)**, statically rendered where possible, with server components and server actions.
- **A headless CMS** for the `Property`, `Report` and `Founder` collections and the site settings. Use Sanity, or any headless CMS with a friendly editor. The schemas mirror `content/*.json`.
- Styling: port `assets/css/site.css` as-is (global CSS or CSS Modules). It is the design system. Don't re-theme with a UI kit.
- Fonts: `next/font/google`, loading Cormorant Garamond (500, 600, 500 italic), Inter (400, 500, 600) and Montserrat (500, 600).
- Images: `next/image`, with AVIF/WebP output, explicit `sizes`, and the hero set as `priority`.
- Hosting: any Node host (for example Vercel), with the region in or near India.

**Open decisions to confirm with the client:** CMS vendor, form destination (email, CRM or both), member sign-in method, and the hosting account.

---

## 3. Routes ↔ design files

| Route | Design file | Notes |
|---|---|---|
| `/` | `Main.dc.html` | Full-bleed hero, three asset classes, "Why Pregio Crest", report teaser, owner invitation |
| `/collection` | `Collection.dc.html` | Grid of 8–12 cards with an asset-class filter. Details gated (§5). |
| `/collection/[slug]` | `Property.dc.html` | Template: gallery, story, key facts, dossier summary, viewing form |
| `/advisory` | `Advisory.dc.html` | Three services; six-step process (Brief → Handover) |
| `/our-standard` | `Standard.dc.html` | Asset tests, dossier, escrow diagram, code of conduct. Anchors `#tests #dossier #escrow #conduct`. |
| `/research` | `Research.dc.html` | Report cards; download unlocked after the form |
| `/owners` | `Owners.dc.html` | Confidential enquiry form |
| `/about` | `About.dc.html` | Philosophy; founders from the CMS |
| `/private-circle` | `PrivateCircle.dc.html` | Membership request form |
| `/contact` | `Contact.dc.html` | Details, WhatsApp button, map embed |
| `/privacy`, `/terms`, `/disclaimer` | *(not designed)* | Simple text pages using the `wrap-narrow` layout and existing type styles. Copy to come from the client's counsel. |
| `/members/sign-in` | *(not designed)* | Minimal form in the same style as the other forms. See §5. |

The shared `Header` (sticky; collapses to a "Menu" toggle below 1120px) and `Footer` appear on every page. Header prop `active` sets `aria-current="page"`.

---

## 4. Design system (from `site.css`)

**Colours:** these come from the logo. Gold is for thin rules and highlights only.

| Token | Hex | Use |
|---|---|---|
| `--green` | `#123524` | Headings, primary buttons, dark sections |
| `--green-2` | `#1B4632` | Primary hover |
| `--gold` | `#B8892E` | Thin rules, ticks, dividers **only**. It fails text contrast on ivory. |
| `--gold-ink` | `#8A6420` | Small gold text on light backgrounds (4.8:1 on ivory) |
| `--gold-soft` | `#D4AF63` | Small gold text on green (6.5:1) |
| `--ivory` | `#F7F3EA` | Alternate section ground |
| `--charcoal` | `#2B2B2B` | Body text |
| `--muted` | `#5C5A55` | Secondary text |

**Type:** Cormorant Garamond for headings (`.display .h1 .h2 .h3`). Inter for body (`.lead .body .small`). Montserrat uppercase with 0.16–0.22em tracking for labels and buttons (`.eyebrow .h4 .btn .link`). Sizes use `clamp()`, so they scale fluidly.

**Components:** `.btn-primary / -ghost / -light / -ivory`, `.link` (gold-underlined text link), `.frame` + `.ph-tag` (image with placeholder tag), form kit (`.form .field .input .choice .consent .privacy-note .confirm`), `.tick`, `.rule`, `.placeholder` (gold-highlighted missing content).

**Motion:** slow and subtle. Text fades and rises once on load (`.rise .d1–.d4`). Large images drift over 28s (`.drift`). Images zoom 3.5% on card hover. All of it is disabled under `prefers-reduced-motion`. Optional: trigger `.rise` on scroll into view with IntersectionObserver. Keep it to once per element. No parallax, no carousels.

---

## 5. Non-negotiable rules

1. **Never show prices.** There is no price field anywhere. Every home shows "Price on request", including to members.
2. **Never show exact addresses publicly.** Only `locationArea` (e.g. "Coonoor, Nilgiris"). The exact address is shared only after a viewing is confirmed, offline.
3. **Members-only data must be gated on the server.** In the design, non-members see the card details blurred under "Members of the Private Circle see full details". In production, the blur is **visual only**. For visitors who are not signed in, do not send the gated fields (`_membersOnly` in `content/collection.json`) in the HTML, the RSC payload or any API response. Render placeholder bars under the blur instead of the real text.
4. **Membership is by request.** Submitting the Private Circle form creates a *pending* request. An admin approves it, and only then can the member sign in. Suggested sign-in: passwordless email magic link, with a session cookie (httpOnly, secure, SameSite=Lax).
5. **No pop-ups or modals.** Form confirmations replace the form in place (`role="status"`), as in the design.
6. **Don't invent content.** No testimonials, statistics, awards, client names or deal counts. Keep every `[bracketed]` placeholder visible until the client supplies the real text. Banned words: "dream home", "best ever", "unbeatable", and similar hype.

---

## 6. Forms and the DPDP Act, 2023

There are five forms: **Private viewing** (property page), **Report download** (Research), **Owner enquiry**, **Private Circle membership**, and the **member sign-in** (not designed).

Each data-collecting form must have:
- A required, **unticked** consent checkbox, with purpose-specific wording. Keep the wording from the design.
- The privacy notice text below it: what is collected, why, withdrawal and erasure rights, the contact, and a link to `/privacy`.
- Server-side validation with zod or similar, a honeypot field, and rate limiting. No third-party captcha that sets tracking cookies before consent.
- A stored **consent record** with the submission: timestamp, form ID, purpose text, privacy-notice version and IP. This lets consent be shown and withdrawn later.
- On success: the in-page confirmation, an acknowledgement email to the user, and a notification to the team. Destination is still to be confirmed (§2).
- **Report download:** after a successful submit, return a short-lived signed URL to the PDF. Don't expose a public static link.
- **Membership fields** (from the brief): name, email, mobile, city, country of residence, budget band (₹5–10 cr / ₹10–25 cr / ₹25 cr+), interest (buy / sell / both), preferred asset class, and how they heard of us. The design adds an optional "who introduced you" field for referrals.

Also needed: a privacy policy naming a Grievance Officer, a process for data-principal requests, and minimal analytics. Analytics should be cookieless or loaded only after consent. Counsel should review all legal copy.

**SEO for gated pages:** consider `noindex` on `/collection/[slug]`. The public page has little content beyond the gated fields, and indexing increases exposure.

---

## 7. SEO and metadata

- Titles and descriptions per route: `content/seo.json`. Use the Next.js `generateMetadata` function.
- Open Graph and Twitter cards: 1200×630 image per page. Default: hero landscape with logo.
- `sitemap.xml` and `robots.txt`. Canonical URLs. `lang="en-IN"`.
- JSON-LD: `Organization` / `RealEstateAgent` (name, logo, contact, social links). **No** `Offer`/price markup on properties.

---

## 8. Accessibility and performance

- WCAG 2.2 AA. The design already uses real `<button>`/`<a>`/`<label>`, `aria-pressed` on filters and thumbnails, `aria-expanded` on the menu toggle, a skip link and visible focus rings (gold outline). Keep all of these.
- Alt text on every content image. Decorative images get `alt=""`.
- Hit targets ≥ 44px. Test at 360px width and through the full keyboard flow.
- Mobile-first. Lighthouse targets: Performance ≥ 90 on mobile, Accessibility 100. LCP image (hero) preloaded, fonts with `display: swap`, no layout shift from images (set aspect ratios as in the design).

---

## 9. Content the client still owes

Gold `[brackets]` in the design mark each of these:
- Commissioned photography: hero, three asset classes, every property, report covers, founder portraits
- Real Collection No. 1 homes (8–12), with stories, facts and dossier notes
- Office address, phone, email, WhatsApp number, hours, map location
- RERA agent registration number(s) per state
- Founder names, titles, bios and LinkedIn URLs
- Report editions, PDFs, page counts and dates
- Property Search Mandate retainer terms
- Escrow agent or bank name; law firm named in dossier summaries
- Privacy policy, terms and disclaimer text; privacy email and Grievance Officer
- Response-time promise (shown as "[two working days]")
- **Drafts to confirm:** the Signature Asset tests and the code of conduct on `/our-standard`

---

## 10. Definition of done

- [ ] Every route in §3 matches its design file in layout, copy and styles, at 1440px and 390px
- [ ] Collection and Research content come from the CMS. A non-developer can add a home or report and publish it.
- [ ] A non-member's HTML/RSC payload for `/collection` contains no gated fields (check with view-source)
- [ ] No price or exact address appears anywhere in the codebase output
- [ ] All forms: consent required, consent recorded, confirmation in place, emails sent, no pop-ups
- [ ] Report download only via a signed URL after submit
- [ ] Metadata, OG images, sitemap and robots in place
- [ ] Keyboard-only and screen-reader pass; reduced-motion respected
- [ ] Lighthouse mobile: Perf ≥ 90, A11y = 100, SEO = 100
