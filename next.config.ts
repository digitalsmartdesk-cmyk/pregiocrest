import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Static design preview for GitHub Pages (`npm run build:preview`): exported HTML under a
 * base path, images served as-is, and the server actions replaced by inactive stand-ins.
 */
const previewConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { loader: 'custom', loaderFile: './lib/image-loader.ts' },
  turbopack: { resolveAlias: { '@/app/actions': './lib/actions-preview.ts' } },
};

const nextConfig: NextConfig = preview ? previewConfig : {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75, 80],
  },
  // Content is read from /content at request time and report PDFs from /private:
  // make sure both ship with the server bundle.
  outputFileTracingIncludes: {
    '/**': ['./content/**/*'],
    '/api/reports/**': ['./private/reports/**/*'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/members/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
};

export default nextConfig;
