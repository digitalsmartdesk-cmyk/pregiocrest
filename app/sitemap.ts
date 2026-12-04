import type { MetadataRoute } from 'next';
import seo from '@/content/seo.json';
import { siteUrl } from '@/lib/mail';

/** Public pages only. Property pages are noindex (HANDOFF §6), so they are left out. */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = seo.pages.map((p) => p.path).filter((p) => !p.includes('['));
  return [...pages, '/privacy', '/terms', '/disclaimer'].map((p) => ({
    url: `${base}${p === '/' ? '' : p}`,
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : 0.7,
  }));
}
