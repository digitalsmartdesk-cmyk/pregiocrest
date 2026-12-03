import Link from 'next/link';
import { CompleteSignInForm } from '@/components/forms/SignInForms';
import { readSignInToken } from '@/lib/auth';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/members/verify',
  title: 'Member sign in | Pregio Crest',
  description: 'Sign in to the Private Circle.',
  noindex: true,
});

type Props = { searchParams: Promise<{ token?: string | string[] }> };

export default async function VerifyPage({ searchParams }: Props) {
  const raw = (await searchParams).token;
  const token = typeof raw === 'string' ? raw : '';
  const valid = !!readSignInToken(token);
  return (
    <main id="main">
      <section className="section" aria-labelledby="verify-title">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 680 }}>
          <p className="eyebrow">The Private Circle</p>
          <h1 id="verify-title" className="h1">
            Member sign in
          </h1>
          <hr className="rule" />
          {valid ? (
            <CompleteSignInForm token={token} />
          ) : (
            <p className="body" role="status">
              This sign-in link has expired or has already been used. <Link href="/members/sign-in">Request a new link</Link>.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
