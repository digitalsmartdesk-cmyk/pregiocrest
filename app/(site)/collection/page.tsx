import Link from 'next/link';
import { signOut } from '@/app/actions';
import { CollectionBrowser, type CardItem } from '@/components/CollectionBrowser';
import { LockIcon } from '@/components/Icons';
import { getCurrentMember } from '@/lib/auth';
import { getCollectionSettings, getProperties, toPublicProperty } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/collection');

export default async function CollectionPage() {
  const [member, properties, settings] = await Promise.all([getCurrentMember(), getProperties(), getCollectionSettings()]);

  // Gating happens here, on the server: visitors who are not signed-in members receive the
  // public fields only. The location area and facts never reach their HTML or RSC payload.
  const items: CardItem[] = properties.map((p) => {
    const pub = toPublicProperty(p);
    const card: CardItem = { slug: pub.slug, code: pub.code, assetClass: pub.assetClass, cardImage: pub.cardImage, cardAlt: pub.cardAlt };
    if (member) card.details = { locationArea: p.locationArea, facts: p.facts };
    return card;
  });
  const hasSamples = properties.some((p) => p.sample);

  const notice = member ? (
    <form action={signOut} className="small" style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <span>Signed in as a member. {member.name || member.email}</span>
      <span aria-hidden="true">·</span>
      <button type="submit" className="text-btn small">
        Sign out
      </button>
    </form>
  ) : (
    <p className="small" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <LockIcon />
      <span>
        Members of the Private Circle see full details. <Link href="/private-circle">Request membership</Link> · <Link href="/members/sign-in">Sign in</Link>
      </span>
    </p>
  );

  return (
    <main id="main">
      <section className="section-tight" aria-labelledby="col-title" style={{ paddingTop: 'clamp(72px, 8vw, 120px)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))', gap: '32px 96px', alignItems: 'end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eyebrow rise">The Signature Collection</p>
            <h1 id="col-title" className="h1 rise d1">
              {settings.title}
            </h1>
          </div>
          <p className="lead rise d2">
            A private selection of hillside, lakeside and forest-edge homes. Locations and details are shared with members of the Private Circle. Every price is on
            request.
          </p>
        </div>
      </section>

      <CollectionBrowser
        title={settings.title}
        items={items}
        notice={notice}
        sampleNote={
          hasSamples ? (
            <p className="small" style={{ color: '#8A6420' }}>
              Sample entries shown. Replace with the homes in {settings.title}.
            </p>
          ) : null
        }
      />

      <section className="section bg-ivory" aria-labelledby="join-title">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 22 }}>
          <hr className="rule" />
          <h2 id="join-title" className="h2">
            Membership is by request.
          </h2>
          <p className="lead" style={{ maxWidth: 560 }}>
            Members see each home&apos;s location and dossier summary, and hear of new homes before they are made public.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, paddingTop: 8 }}>
            <Link className="btn btn-primary" href="/private-circle">
              Join the Private Circle
            </Link>
            {!member && (
              <Link className="btn btn-ghost" href="/members/sign-in">
                Member sign in
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
