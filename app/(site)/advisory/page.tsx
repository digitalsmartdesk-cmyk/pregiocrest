import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/Icons';
import { Todo } from '@/components/Ph';
import { PhTag } from '@/components/PhTag';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/advisory');

const STEPS = [
  ['01', 'Brief', 'We agree what you are looking for: setting, size, budget and timing.'],
  ['02', 'Shortlist', 'A short list of verified homes, each with its dossier summary.'],
  ['03', 'Visit', 'Private viewings, arranged around you and accompanied by us.'],
  ['04', 'Negotiate', 'We negotiate terms and price, working with your lawyers and advisers.'],
  ['05', 'Escrow', 'Funds move through an escrow account. We never hold client money.'],
  ['06', 'Handover', 'Registration, keys, and a handover file for the home.'],
];

const col = { display: 'flex', flexDirection: 'column' } as const;

export default function AdvisoryPage() {
  return (
    <main id="main">
      <section aria-labelledby="adv-title" style={{ position: 'relative', overflow: 'hidden', background: '#123524' }}>
        <div className="frame" style={{ position: 'absolute', inset: 0, background: '#123524' }}>
          <Image className="drift" src="/assets/img/hills-2.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(14,42,28,0.9) 0%, rgba(14,42,28,0.7) 45%, rgba(14,42,28,0.15) 100%)' }}
        />
        <PhTag style={{ left: 'auto', right: 20 }} />
        <div
          className="wrap on-dark"
          style={{ position: 'relative', paddingTop: 'clamp(96px, 10vw, 160px)', paddingBottom: 'clamp(96px, 10vw, 160px)', ...col, gap: 26 }}
        >
          <p className="eyebrow on-dark rise">Advisory services</p>
          <h1 id="adv-title" className="h1 rise d1" style={{ color: '#F7F3EA', maxWidth: 760 }}>
            Counsel for a small number of significant transactions.
          </h1>
          <p className="lead rise d2" style={{ maxWidth: 560 }}>
            We advise buyers and sellers of homes worth ₹5 crore and above, from first brief to final handover.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="svc-title">
        <div className="wrap" style={{ ...col, gap: 40 }}>
          <div style={{ ...col, gap: 18 }}>
            <p className="eyebrow">What we do</p>
            <h2 id="svc-title" className="h2">
              Three ways to work with us
            </h2>
          </div>
          <div>
            <article className="svc">
              <div style={{ ...col, gap: 14 }}>
                <p className="num">01</p>
                <h3 className="h3">Buy-side advisory</h3>
              </div>
              <div style={{ ...col, gap: 20 }}>
                <p className="lead">We find, verify and negotiate a home on your behalf.</p>
                <ul>
                  <li>Access to homes released privately to members</li>
                  <li>A verification dossier for every home you consider</li>
                  <li>Negotiation, and coordination with your lawyers and advisers</li>
                </ul>
              </div>
            </article>
            <article className="svc">
              <div style={{ ...col, gap: 14 }}>
                <p className="num">02</p>
                <h3 className="h3">Sell-side exclusive mandates</h3>
              </div>
              <div style={{ ...col, gap: 20 }}>
                <p className="lead">A private sale, run by one firm, with no portal listings.</p>
                <ul>
                  <li>Confidential valuation</li>
                  <li>A dossier prepared before the home is shown</li>
                  <li>Buyers vetted before they visit</li>
                </ul>
                <div>
                  <Link className="link" href="/owners">
                    For owners <Arrow />
                  </Link>
                </div>
              </div>
            </article>
            <article className="svc" style={{ borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
              <div style={{ ...col, gap: 14 }}>
                <p className="num">03</p>
                <h3 className="h3">Property Search Mandate</h3>
                <p className="eyebrow" style={{ fontSize: 11 }}>
                  Budgets of ₹25 crore and above
                </p>
              </div>
              <div style={{ ...col, gap: 20 }}>
                <p className="lead">A dedicated search for a specific home, across the private market.</p>
                <ul>
                  <li>A written brief, agreed at the outset</li>
                  <li>
                    <span>
                      A retainer applies. <Todo>[Retainer terms]</Todo>
                    </span>
                  </li>
                  <li>Regular, private reports on progress</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-green on-dark" aria-labelledby="proc-title">
        <div className="wrap" style={{ ...col, gap: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '24px 96px', alignItems: 'end' }}>
            <div style={{ ...col, gap: 18 }}>
              <p className="eyebrow on-dark">The process</p>
              <h2 id="proc-title" className="h2">
                Six steps, from brief to handover
              </h2>
            </div>
            <p className="lead">The same steps for every client, whatever the size of the transaction.</p>
          </div>
          <ol className="steps">
            {STEPS.map(([n, title, text]) => (
              <li key={n}>
                <p className="num" style={{ fontSize: 36 }}>
                  {n}
                </p>
                <h3 className="h3" style={{ fontSize: 26 }}>
                  {title}
                </h3>
                <p className="small">{text}</p>
              </li>
            ))}
          </ol>
          <div>
            <Link className="link" href="/our-standard#escrow">
              How escrow protects you <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="adv-cta">
        <div className="wrap-narrow" style={{ ...col, alignItems: 'center', textAlign: 'center', gap: 22 }}>
          <hr className="rule" />
          <h2 id="adv-cta" className="h2">
            Begin with a conversation.
          </h2>
          <p className="lead" style={{ maxWidth: 560 }}>
            Tell us what you are looking for, or what you wish to sell. Everything you share stays confidential.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, paddingTop: 8 }}>
            <Link className="btn btn-primary" href="/contact">
              Speak to an adviser
            </Link>
            <Link className="btn btn-ghost" href="/private-circle">
              Join the Private Circle
            </Link>
          </div>
          <p className="small" style={{ paddingTop: 12 }}>
            Wealth managers, lawyers and CAs: we welcome introductions. <Link href="/contact">Contact us about referrals</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
