import Image from 'next/image';
import { MembershipForm } from '@/components/forms/MembershipForm';
import { Tick } from '@/components/Icons';
import { getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/private-circle');

export default async function PrivateCirclePage() {
  const site = await getSite();
  return (
    <main id="main" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
      <section className="on-dark" aria-labelledby="pc-title" style={{ flex: '1 1 440px', minWidth: 0, background: '#123524', color: '#F7F3EA', position: 'relative', overflow: 'hidden' }}>
        <Image src="/assets/img/hero-hills.jpg" alt="" fill priority sizes="(max-width: 1100px) 100vw, 40vw" style={{ objectFit: 'cover', opacity: 0.22 }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 28, padding: 'clamp(64px, 7vw, 112px) clamp(20px, 5vw, 80px)' }}>
          <p className="eyebrow on-dark rise">The Private Circle</p>
          <h1 id="pc-title" className="h1 rise d1" style={{ color: '#F7F3EA' }}>
            Membership is by request.
          </h1>
          <p className="lead rise d2" style={{ maxWidth: 460 }}>
            Members see the Signature Collection in full, and hear of new homes before they are made public. Each request is reviewed by our team.
          </p>
          <ul className="perks rise d3" style={{ maxWidth: 460 }}>
            <li>
              <Tick />
              Private access to new homes, before public release
            </li>
            <li>
              <Tick />
              Location areas, key facts and dossier summaries
            </li>
            <li style={{ borderBottom: '1px solid rgba(247,243,234,0.18)' }}>
              <Tick />
              Our research, as each edition is published
            </li>
          </ul>
        </div>
      </section>

      <section aria-label="Membership request form" style={{ flex: '999 1 620px', minWidth: 0, padding: 'clamp(56px, 6vw, 104px) clamp(20px, 5vw, 96px)' }}>
        <MembershipForm privacyEmail={site.contact.privacyEmail} responseTime={site.responseTime} />
      </section>
    </main>
  );
}
