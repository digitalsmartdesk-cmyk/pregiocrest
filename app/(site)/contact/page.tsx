import Link from 'next/link';
import { isPlaceholder, Ph } from '@/components/Ph';
import { getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/contact');

const telHref = (phone: string) => (isPlaceholder(phone) ? 'tel:[phone]' : `tel:${phone.replace(/[^+\d]/g, '')}`);
const mailHref = (email: string) => (isPlaceholder(email) ? 'mailto:[email]' : `mailto:${email}`);

export default async function ContactPage() {
  const { contact } = await getSite();
  const mapReady = /^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/.test(contact.mapEmbed);

  return (
    <main id="main">
      <section className="section" aria-labelledby="ct-title" style={{ paddingBottom: 'clamp(40px, 5vw, 72px)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))', gap: '32px 96px', alignItems: 'end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eyebrow rise">Contact</p>
            <h1 id="ct-title" className="h1 rise d1">
              Speak with us in confidence.
            </h1>
          </div>
          <p className="lead rise d2">Meetings are by appointment, at our office or wherever suits you.</p>
        </div>
      </section>

      <section className="section-tight" aria-label="Contact details and map" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 72px', alignItems: 'stretch' }}>
          <div style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 32 }}>
            <dl style={{ margin: 0, borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
              <div className="row">
                <dt>Office</dt>
                <dd>
                  {contact.address.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      <Ph wrap>{line}</Ph>
                    </span>
                  ))}
                </dd>
              </div>
              <div className="row">
                <dt>Phone</dt>
                <dd>
                  <a href={telHref(contact.phone)}>
                    <Ph>{contact.phone}</Ph>
                  </a>
                </dd>
              </div>
              <div className="row">
                <dt>Email</dt>
                <dd>
                  <a href={mailHref(contact.email)}>
                    <Ph>{contact.email}</Ph>
                  </a>
                </dd>
              </div>
              <div className="row">
                <dt>Hours</dt>
                <dd>
                  <Ph wrap>{contact.hours}</Ph>
                </dd>
              </div>
            </dl>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a className="btn btn-primary" href={contact.whatsapp} aria-label="Message us on WhatsApp" rel="noopener">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 8 19.6z" />
                  <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 1c-1.3-.5-2.6-1.8-3.1-3.1l1-1-1-2z" />
                </svg>
                WhatsApp us
              </a>
              <a className="btn btn-ghost" href={telHref(contact.phone)}>
                Call
              </a>
            </div>
            <p className="small">
              Selling a home? Use our <Link href="/owners#enquiry">confidential enquiry form</Link>. Wealth managers, lawyers and CAs are welcome to write to us about
              introductions.
            </p>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0 }}>
            {mapReady ? (
              <div className="map">
                <iframe src={contact.mapEmbed} title="Map: Pregio Crest office" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            ) : (
              <div className="map" role="img" aria-label="Map placeholder: office location">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', padding: 24 }}>
                  <svg width="34" height="44" viewBox="0 0 34 44" fill="none" stroke="#123524" strokeWidth="1.4" aria-hidden="true">
                    <path d="M17 42s15-14 15-25A15 15 0 0 0 2 17c0 11 15 25 15 25z" />
                    <circle cx="17" cy="17" r="5" stroke="#B8892E" />
                  </svg>
                  <span className="map-label">Map embed</span>
                  <span className="small">
                    <span className="placeholder">[Office location — Google Maps embed]</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="ct-cta">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 22 }}>
          <hr className="rule" />
          <h2 id="ct-cta" className="h2">
            See the Collection in full.
          </h2>
          <div style={{ paddingTop: 8 }}>
            <Link className="btn btn-primary" href="/private-circle">
              Join the Private Circle
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
