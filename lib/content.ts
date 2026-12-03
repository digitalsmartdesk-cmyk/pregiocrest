import 'server-only';
import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '@/keystatic.config';
import seoData from '@/content/seo.json';
import type { AssetClassId } from './asset-classes';

const reader = () => createReader(process.cwd(), keystaticConfig);

// ---------- Properties & member gating ----------

/** Fields every visitor may receive. Anything not listed here is members-only. */
export interface PublicProperty {
  slug: string;
  code: string;
  name: string;
  assetClass: AssetClassId;
  cardImage: string;
  cardAlt: string;
  dossier: { title: string; environment: string; site: string; ownershipCost: string };
  sample: boolean;
}

/** Members-only fields (content/collection.json `_membersOnly`). Sent only to signed-in members. */
export interface MemberDetails {
  locationArea: string;
  facts: string;
  headline: string;
  story: string[];
  builtArea: string;
  landArea: string;
  setting: string;
  nearestCity: { name: string; distance: string };
  nearestAirport: { name: string; distance: string };
  gallery: { image: string; alt: string }[];
}

export type FullProperty = PublicProperty & MemberDetails;

type Entry = Awaited<ReturnType<ReturnType<typeof reader>['collections']['properties']['all']>>[number];

function toFull({ slug, entry: e }: Entry): FullProperty & { published: boolean } {
  return {
    slug,
    code: e.code,
    name: e.name,
    assetClass: e.assetClass as AssetClassId,
    cardImage: e.cardImage ?? '',
    cardAlt: e.cardAlt,
    dossier: e.dossier,
    sample: e.sample,
    published: e.published,
    locationArea: e.locationArea,
    facts: e.facts,
    headline: e.headline,
    story: [...e.story],
    builtArea: e.builtArea,
    landArea: e.landArea,
    setting: e.setting,
    nearestCity: e.nearestCity,
    nearestAirport: e.nearestAirport,
    gallery: e.gallery.filter((g) => g.image).map((g) => ({ image: g.image as string, alt: g.alt })),
  };
}

/** Builds the public view from an allow-list, so a new CMS field is private by default. */
export function toPublicProperty(p: PublicProperty): PublicProperty {
  return { slug: p.slug, code: p.code, name: p.name, assetClass: p.assetClass, cardImage: p.cardImage, cardAlt: p.cardAlt, dossier: { ...p.dossier }, sample: p.sample };
}

export function toMemberDetails(p: FullProperty): MemberDetails {
  return {
    locationArea: p.locationArea,
    facts: p.facts,
    headline: p.headline,
    story: p.story,
    builtArea: p.builtArea,
    landArea: p.landArea,
    setting: p.setting,
    nearestCity: p.nearestCity,
    nearestAirport: p.nearestAirport,
    gallery: p.gallery,
  };
}

const byCode = (a: { code: string }, b: { code: string }) => a.code.localeCompare(b.code, 'en', { numeric: true });

/** Server-only: full records. Never pass these to a client component or render them for non-members. */
export const getProperties = cache(async (): Promise<FullProperty[]> => {
  const all = await reader().collections.properties.all();
  return all.map(toFull).filter((p) => p.published).sort(byCode);
});

export const getProperty = cache(async (slug: string): Promise<FullProperty | null> => {
  return (await getProperties()).find((p) => p.slug === slug) ?? null;
});

export const getCollectionSettings = cache(async () => {
  return (await reader().singletons.collectionSettings.read()) ?? { number: 1, title: 'Collection No. 1' };
});

// ---------- Research ----------

export interface Report {
  id: string;
  kind: string;
  title: string;
  edition: string;
  summary: string;
  meta: string;
  cover: string;
}

/** Report records without the private file reference (safe to send to the browser). */
export const getReports = cache(async (): Promise<Report[]> => {
  const all = await reader().collections.reports.all();
  return all
    .sort((a, b) => (a.entry.order ?? 99) - (b.entry.order ?? 99) || a.slug.localeCompare(b.slug))
    .map(({ slug, entry: e }) => ({ id: slug, kind: e.kind, title: e.title, edition: e.edition, summary: e.summary, meta: e.meta, cover: e.cover ?? '' }));
});

/** Server-only: the stored PDF file name for a report, or null when not uploaded yet. */
export async function getReportFile(id: string): Promise<string | null> {
  const entry = await reader().collections.reports.read(id);
  const file = entry?.file ?? null;
  if (!file || /^\[.*\]$/.test(file)) return null;
  return file;
}

// ---------- The firm ----------

export const getFounders = cache(async () => {
  const all = await reader().collections.founders.all();
  return all
    .sort((a, b) => (a.entry.order ?? 99) - (b.entry.order ?? 99) || a.slug.localeCompare(b.slug))
    .map(({ slug, entry: e }) => ({ slug, name: e.name, role: e.role, bio: e.bio, photo: e.photo ?? '', linkedin: e.linkedin }));
});

export type SiteSettings = NonNullable<Awaited<ReturnType<ReturnType<typeof reader>['singletons']['site']['read']>>>;

export const getSite = cache(async (): Promise<SiteSettings> => {
  const site = await reader().singletons.site.read();
  if (!site) throw new Error('content/site.json is missing');
  return site;
});

export const getLegal = cache(async () => {
  const legal = await reader().singletons.legal.read();
  if (!legal) throw new Error('content/legal.json is missing');
  return legal;
});

// ---------- SEO ----------

export function getSeo(pathname: string): { title: string; description: string } {
  const page = seoData.pages.find((p) => p.path === pathname);
  if (!page) throw new Error(`No SEO entry for ${pathname} in content/seo.json`);
  return { title: page.title, description: page.description };
}
