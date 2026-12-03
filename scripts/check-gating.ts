/**
 * Definition-of-done check (HANDOFF §10): fetches the Collection and every property page as a
 * visitor who is not signed in, and fails if any members-only value appears in the HTML
 * (which also carries the RSC payload).
 *
 *   npm run check:gating -- http://localhost:3000
 */
import { readdirSync, readFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const dir = new URL('../content/properties/', import.meta.url);
const homes = readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ slug: f.replace(/\.json$/, ''), ...JSON.parse(readFileSync(new URL(f, dir), 'utf8')) }));

const publicAlts = new Set(homes.map((h) => h.cardAlt));
const secrets = new Set<string>();
for (const h of homes) {
  for (const v of [h.locationArea, h.facts, h.headline, ...h.story, h.builtArea, h.landArea, h.setting, h.nearestCity.name, h.nearestCity.distance, h.nearestAirport.name, h.nearestAirport.distance]) {
    if (v) secrets.add(v);
  }
  for (const g of h.gallery) if (!publicAlts.has(g.alt)) secrets.add(g.alt);
}
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#x27;').replace(/"/g, '&quot;');

let failures = 0;
for (const path of ['/collection', ...homes.filter((h) => h.published).map((h) => `/collection/${h.slug}`)]) {
  const html = await (await fetch(base + path, { headers: { 'cache-control': 'no-cache' } })).text();
  const leaks = [...secrets].filter((s) => html.includes(s) || html.includes(escape(s)) || html.includes(JSON.stringify(s).slice(1, -1)));
  if (leaks.length) {
    failures += leaks.length;
    console.error(`FAIL ${path}: ${leaks.slice(0, 5).join(' | ')}`);
  } else console.log(`ok   ${path}`);
}
if (failures) {
  console.error(`\n${failures} members-only value(s) found in public pages.`);
  process.exit(1);
}
console.log('\nNo members-only data in public pages.');
