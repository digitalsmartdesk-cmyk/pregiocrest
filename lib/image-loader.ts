'use client';

/** Image loader for the static preview: files are served as-is, under the base path. */
export default function previewImageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${src.startsWith('/') ? base : ''}${src}?w=${width}`;
}
