import type { Metadata } from 'next';
import { getSeo } from './content';
// Paths are resolved against metadataBase (NEXT_PUBLIC_SITE_URL), which includes any base path.
import { PREVIEW } from './preview';

export const OG_IMAGE = { url: '/og/default.jpg', width: 1200, height: 630, alt: 'Pregio Crest — Signature Real Estate' };

export function buildMetadata({ path, title, description, noindex }: { path: string; title: string; description: string; noindex?: boolean }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'Pregio Crest', url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
    ...(noindex || PREVIEW ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Metadata for a route listed in content/seo.json. */
export function pageMetadata(path: string): Metadata {
  return buildMetadata({ path, ...getSeo(path) });
}
