import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignInForm } from '@/components/forms/SignInForms';
import { getCurrentMember } from '@/lib/auth';
import { getSite } from '@/lib/content';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/members/sign-in',
  title: 'Member sign in | Pregio Crest',
  description: 'Sign in to the Private Circle.',
  noindex: true,
});

export default async function SignInPage() {
  if (await getCurrentMember()) redirect('/collection');
  const site = await getSite();
  return (
    <main id="main">
      <section className="section" aria-labelledby="signin-title">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 680 }}>
          <p className="eyebrow rise">The Private Circle</p>
          <h1 id="signin-title" className="h1 rise d1">
            Member sign in
          </h1>
          <p className="lead rise d2">Enter the email address you gave with your membership request. We will send you a link to sign in. There is no password.</p>
          <hr className="rule" />
          <SignInForm privacyEmail={site.contact.privacyEmail} />
          <p className="small">
            Not yet a member? <Link href="/private-circle">Request membership</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
