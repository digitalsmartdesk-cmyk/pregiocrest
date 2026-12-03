# Pregio Crest website

You are building the production website for Pregio Crest, a private real estate advisory firm in India ("Signature Real Estate").

## Start here
1. Read `HANDOFF.md` in full. It holds the spec: stack, routes, data gating, forms and the definition of done.
2. Read `brief/original-brief.md` for the client's intent.
3. Treat `design/*.dc.html` as the source of truth for layout, copy and styling. The format is explained in HANDOFF.md §1.
4. Port `assets/css/site.css` as the design system. Seed the CMS from `content/*.json`.

## Rules that must never break
- No prices anywhere: always "Price on request". No exact addresses: location area only.
- Members-only property fields are gated on the server. The blur in the design is visual only.
- Every form needs an unticked required consent checkbox and a privacy notice (DPDP Act 2023), a stored consent record, and an in-page confirmation. No pop-ups or modals.
- Don't invent testimonials, statistics, awards, client names or new copy. Keep `[bracketed]` placeholders visible until the client supplies content.
- Gold (#B8892E) is for thin rules only. Use #8A6420 for gold text on light backgrounds and #D4AF63 on green.
- Motion stays slow and subtle, and respects `prefers-reduced-motion`.

## Working style
- Before building, confirm the open decisions in HANDOFF.md §2 (CMS, form destination, sign-in method, hosting) with the user. If they're unavailable, use the stated defaults.
- Build route by route. Compare each page against its design file at 1440px and 390px before moving on.
