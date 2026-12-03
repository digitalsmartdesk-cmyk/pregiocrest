import Image from 'next/image';
import { OwnerForm } from '@/components/forms/OwnerForm';
import { Ph } from '@/components/Ph';
import { PhTag } from '@/components/PhTag';
import { getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/owners');

const HOW = [
  ['01', 'Confidential valuation', 'We assess your home privately, with a written view of value. No one else is told.'],
  ['02', 'No portal listings', 'Your home is released only to members of the Private Circle. It never appears on a property portal.'],
  ['03', 'Buyers vetted first', "We confirm each buyer's identity and means before they visit. Viewings are by appointment, with us present."],
];

export default async function OwnersPage() {
  const site = await getSite();
  return (
    <main id="main">
      <section aria-labelledby="own-title" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(520px, 100%), 1fr))', background: '#F7F3EA' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26, padding: 'clamp(72px, 8vw, 128px) clamp(20px, 5vw, 96px)' }}>
          <p className="eyebrow rise">For owners</p>
          <h1 id="own-title" className="h1 rise d1">
            Selling a rare home? Speak to us in confidence.
          </h1>
          <p className="lead rise d2" style={{ maxWidth: 520 }}>
            A private sale, prepared with care. Your home is never listed on a portal, and only vetted buyers see it.
          </p>
          <div className="rise d3" style={{ paddingTop: 6 }}>
            <a className="btn btn-primary" href="#enquiry">
              Begin a confidential enquiry
            </a>
          </div>
        </div>
        <div className="frame" style={{ minHeight: 520 }}>
          <Image className="drift" src="/assets/img/verandah.jpg" alt="Verandah of a heritage bungalow looking over the hills (placeholder image)" fill priority sizes="(max-width: 1040px) 100vw, 50vw" />
          <PhTag />
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="eyebrow">How we sell</p>
            <h2 id="how-title" className="h2">
              Quietly, and to the right buyer.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '48px 56px' }}>
            {HOW.map(([n, title, text]) => (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', gap: 16, borderTop: '1px solid #B8892E', paddingTop: 28 }}>
                <p className="num">{n}</p>
                <h3 className="h3">{title}</h3>
                <p className="body">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="section bg-ivory" aria-labelledby="enq-title">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 96px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eyebrow">Confidential enquiry</p>
            <h2 id="enq-title" className="h2">
              Tell us about your home
            </h2>
            <p className="body">A general area is enough. Please do not share the exact address here. A senior adviser will reply personally.</p>
            <hr className="rule" />
            <p className="small">
              Prefer to talk? Call <Ph>{site.contact.phone}</Ph> or write to <Ph>{site.contact.email}</Ph>.
            </p>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0 }}>
            <OwnerForm privacyEmail={site.contact.privacyEmail} responseTime={site.responseTime} />
          </div>
        </div>
      </section>
    </main>
  );
}
