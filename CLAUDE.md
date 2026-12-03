# Pregio Crest website

Production site for Pregio Crest ("Signature Real Estate"). The design handoff is in `docs/handoff/`:
`HANDOFF.md` is the spec, and `design/*.dc.html` is the source of truth for layout, copy and styles. See `README.md`
for structure, commands and how each rule is enforced.

## Rules that must never break
- No prices anywhere: always "Price on request". No exact addresses: location area only.
- Members-only property fields are gated on the server (`toPublicProperty` allow-list in `lib/content.ts`). Never pass a
  `FullProperty` to a client component or render gated fields without `getCurrentMember()`. Run
  `npm run check:gating -- http://localhost:3000` after touching the Collection or property pages.
- Every form needs an unticked required consent checkbox and a privacy notice (DPDP Act 2023), a stored consent record,
  and an in-page confirmation. No pop-ups or modals. Consent wording lives in `lib/consent.ts`.
- Don't invent testimonials, statistics, awards, client names or new copy. Keep `[bracketed]` placeholders visible
  until the client supplies content.
- Gold (#B8892E) is for thin rules only. Use #8A6420 for gold text on light backgrounds and #D4AF63 on green.
- Motion stays slow and subtle, and respects `prefers-reduced-motion`.

## Working notes
- Next.js 16: read `node_modules/next/dist/docs/` before using an unfamiliar API (see `AGENTS.md`).
- `lib/store.ts`, `lib/signing.ts` and `scripts/` are plain Node (no Next imports) so tests and the admin script can use them.
- Before finishing: `npm run typecheck && npm test && npm run build`.
