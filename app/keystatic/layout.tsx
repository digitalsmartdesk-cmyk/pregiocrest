import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import KeystaticApp from './keystatic';

export const metadata: Metadata = { title: 'Pregio Crest CMS', robots: { index: false, follow: false } };

/**
 * The CMS editor. In production it is only available in Keystatic GitHub mode (editors sign
 * in with GitHub; saves are commits). Local mode writes to the server's disk, so it is
 * development-only.
 */
export default function KeystaticLayout() {
  if (process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO) notFound();
  return <KeystaticApp />;
}
