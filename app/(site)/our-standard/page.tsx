import Link from 'next/link';
import { EscrowArrow, Tick } from '@/components/Icons';
import { Todo } from '@/components/Ph';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/our-standard');

const TESTS = [
  ['01', 'Setting', 'A natural setting that cannot easily be repeated: on a hillside, beside a lake, or at the edge of a forest.'],
  ['02', 'Scarcity', 'Few comparable homes nearby, and little prospect of many more.'],
  ['03', 'Clear title', 'Marketable title, with its ownership history traced.'],
  ['04', 'Access', 'Reliable road access, and a reasonable journey from a city and an airport.'],
  ['05', 'Stewardship', 'Built and kept with respect for the land, water and wildlife around it.'],
];

const DOSSIER = [
  ['Title', 'Ownership chain, encumbrances, approvals and land-use conversions, reviewed by independent counsel.'],
  ['Environment', 'Zoning, forest and eco-sensitive zone status, water source and flood exposure.'],
  ['Site', 'Access, boundaries, slope and structural condition, and safety on the site.'],
  ['Ownership cost', 'Taxes, upkeep, staffing and insurance, estimated for a full year.'],
];

const ESCROW = [
  ['1', 'Terms agreed', 'Buyer and seller sign the agreement, with conditions for release.'],
  ['2', 'Account opened', "An escrow account is opened in the transaction's name."],
  ['3', 'Funds deposited', 'The buyer pays into escrow. The money is held there, not by us.'],
  ['4', 'Conditions met', 'Title, documents and handover conditions are confirmed by both sides.'],
  ['5', 'Release', 'Funds are released to the seller as the sale is registered.'],
];

const CODE = [
  'We act only on transactions of ₹5 crore and above.',
  'We never hold client funds. All money moves through escrow.',
  'We disclose in writing any interest we hold in a transaction.',
  'We share prices and exact addresses only with verified members.',
  'We do not list our homes on property portals.',
  'We keep the identities of buyers and sellers confidential.',
];

const col = { display: 'flex', flexDirection: 'column' } as const;
const twoUp = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '24px 96px', alignItems: 'end' } as const;

export default function StandardPage() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="std-title" style={{ paddingBottom: 'clamp(48px, 6vw, 88px)' }}>
        <div className="wrap" style={{ ...col, gap: 26 }}>
          <p className="eyebrow rise">Our Standard</p>
          <h1 id="std-title" className="display rise d1" style={{ maxWidth: 900 }}>
            Discreet. Researched. Protected.
          </h1>
          <p className="lead rise d2" style={{ maxWidth: 620 }}>
            What a home must be to join the Collection, what we check before we show it, how money moves, and how we conduct ourselves.
          </p>
          <nav aria-label="On this page" className="rise d3" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px', paddingTop: 12 }}>
            <a className="link" href="#tests">The tests</a>
            <a className="link" href="#dossier">The dossier</a>
            <a className="link" href="#escrow">Escrow</a>
            <a className="link" href="#conduct">Code of conduct</a>
          </nav>
        </div>
      </section>

      <section id="tests" className="section bg-ivory" aria-labelledby="tests-title">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 96px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 340px', minWidth: 0, ...col, gap: 20 }}>
            <p className="eyebrow">I · Selection</p>
            <h2 id="tests-title" className="h2">
              The Signature Asset tests
            </h2>
            <p className="body">A home joins the Collection only if it meets every test.</p>
            <p className="small" style={{ color: '#8A6420' }}>
              [Draft — for the team to confirm]
            </p>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0, borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
            {TESTS.map(([n, title, text]) => (
              <div key={n} className="test">
                <p className="num" style={{ fontSize: 34 }}>
                  {n}
                </p>
                <div style={{ ...col, gap: 6 }}>
                  <h3 className="h3" style={{ fontSize: 26 }}>
                    {title}
                  </h3>
                  <p className="body">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dossier" className="section" aria-labelledby="dossier-title">
        <div className="wrap" style={{ ...col, gap: 56 }}>
          <div style={twoUp}>
            <div style={{ ...col, gap: 18 }}>
              <p className="eyebrow">II · Verification</p>
              <h2 id="dossier-title" className="h2">
                The verification dossier
              </h2>
            </div>
            <p className="lead">
              Every home is checked before it is shown. A summary appears on each property page. The full dossier is shared with members under a confidentiality
              agreement.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: 24 }}>
            {DOSSIER.map(([title, text]) => (
              <div key={title} style={{ borderTop: '2px solid #B8892E', background: '#F7F3EA', padding: '32px 28px', ...col, gap: 14 }}>
                <Tick />
                <h3 className="h3">{title}</h3>
                <p className="small">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="escrow" className="section bg-ivory" aria-labelledby="escrow-title">
        <div className="wrap" style={{ ...col, gap: 56 }}>
          <div style={twoUp}>
            <div style={{ ...col, gap: 18 }}>
              <p className="eyebrow">III · Protection</p>
              <h2 id="escrow-title" className="h2">
                How escrow works
              </h2>
            </div>
            <p className="lead">
              Every rupee passes through an escrow account held by <Todo>[escrow agent or bank]</Todo>. Pregio Crest never holds client funds.
            </p>
          </div>
          <ol className="escrow" style={{ listStyle: 'none', margin: 0, padding: 0 }} aria-label="Escrow steps">
            {ESCROW.flatMap(([n, title, text], i) => {
              const step = (
                <li key={n} className={n === '3' ? 'step key on-dark' : 'step'}>
                  <p className="num" style={{ fontSize: 30 }}>
                    {n}
                  </p>
                  <h3 className="h4">{title}</h3>
                  <p className="small">{text}</p>
                </li>
              );
              return i === 0
                ? [step]
                : [
                    <li key={`a${n}`} className="arrow" aria-hidden="true">
                      <EscrowArrow />
                    </li>,
                    step,
                  ];
            })}
          </ol>
        </div>
      </section>

      <section id="conduct" className="section" aria-labelledby="conduct-title">
        <div className="wrap" style={{ ...col, gap: 48 }}>
          <div style={{ ...col, gap: 18 }}>
            <p className="eyebrow">IV · Conduct</p>
            <h2 id="conduct-title" className="h2">
              Our code of conduct
            </h2>
            <p className="small" style={{ color: '#8A6420' }}>
              [Draft — for the team to confirm]
            </p>
          </div>
          <ul className="code">
            {CODE.map((c) => (
              <li key={c}>
                <Tick />
                <p className="body" style={{ color: '#2B2B2B' }}>
                  {c}
                </p>
              </li>
            ))}
          </ul>
          <div style={{ paddingTop: 16, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <Link className="btn btn-primary" href="/private-circle">
              Join the Private Circle
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Speak to an adviser
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
