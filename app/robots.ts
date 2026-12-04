import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/mail';
import { PREVIEW } from '@/lib/preview';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (PREVIEW) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/keystatic'] }],
    sitemap: `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  };
}
