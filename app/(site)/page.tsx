import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/Icons';
import { Ph } from '@/components/Ph';
import { PhTag } from '@/components/PhTag';
import { ASSET_CLASSES } from '@/lib/asset-classes';
import { getReports } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/');

const ASSET_IMAGES: Record<string, { src: string; alt: string }> = {
  hillside: { src: '/assets/img/hills-1.jpg', alt: 'Layered hills in morning mist (placeholder image)' },
  lakeside: { src: '/assets/img/lake-1.jpg', alt: 'A still lake at dawn with hills reflected (placeholder image)' },
  'forest-edge': { src: '/assets/img/forest-1.jpg', alt: 'Forest edge opening onto a meadow (placeholder image)' },
};

const WHY = [
  { n: '01', title: 'Verified', text: 'Every home comes with a dossier covering legal title, environmental checks and site safety.' },
  { n: '02', title: 'Protected', text: 'All money passes through an escrow account. We never hold client funds.' },
  { n: '03', title: 'Discreet', text: 'Homes are released privately, to members, before they are ever made public.' },
];

export default async function HomePage() {
  const reports = await getReports();
  const report = reports.find((r) => r.id === 'rare-address-report') ?? reports[0];

  return (
    <main id="main">
      {/* HERO */}
      <section
        aria-labelledby="hero-title"
        style={{ position: 'relative', minHeight: 'clamp(600px, 58vw, 860px)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: '#123524' }}
      >
        <div className="frame" style={{ position: 'absolute', inset: 0, background: '#123524' }}>
          <Image className="drift" src="/assets/img/hero-hills.jpg" alt="Misty hill ridges at dawn (placeholder image)" fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,42,28,0) 30%, rgba(14,42,28,0.55) 62%, rgba(14,42,28,0.86) 100%)' }}
        />
        <PhTag style={{ left: 'auto', right: 20, bottom: 'auto', top: 20 }} />
        <div
          className="wrap on-dark"
          style={{ position: 'relative', paddingTop: 160, paddingBottom: 'clamp(56px, 7vw, 104px)', display: 'flex', flexDirection: 'column', gap: 28 }}
        >
          <p className="eyebrow on-dark rise">Signature Real Estate</p>
          <h1 id="hero-title" className="display rise d1" style={{ color: '#F7F3EA', maxWidth: 900 }}>
            India&apos;s rare addresses, verified.
          </h1>
          <p className="lead rise d2" style={{ maxWidth: 600 }}>
            Advisory for hillside estates, lakeside enclaves and forest-edge retreats. Transactions of ₹5 crore and above.
          </p>
          <div className="rise d3 btn-row-sm-stack" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 8 }}>
            <Link className="btn btn-ivory" href="/collection">
              View the Collection
            </Link>
            <Link className="btn btn-light" href="/private-circle">
              Join the Private Circle
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section" aria-labelledby="intro-title">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '40px 96px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <p className="eyebrow">The practice</p>
            <h2 id="intro-title" className="h2">
              We advise on few homes, and know each one well.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 8 }}>
            <p className="lead">Pregio Crest advises on property transactions of ₹5 crore and above, and nothing smaller.</p>
            <p className="body">
              For our first three years we focus on one kind of home: the Signature Asset. These are rare, nature-led homes in settings that cannot easily be
              repeated. We take on a small number of transactions each year, so that each receives our full attention.
            </p>
            <div style={{ paddingTop: 8 }}>
              <Link className="link" href="/about">
                Our philosophy <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ASSET CLASSES */}
      <section className="section bg-ivory" aria-labelledby="assets-title">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p className="eyebrow">Signature Assets</p>
              <h2 id="assets-title" className="h2">
                Three settings. One standard.
              </h2>
            </div>
            <Link className="link" href="/collection">
              View the Collection <Arrow />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '48px 32px' }}>
            {ASSET_CLASSES.map((a) => (
              <Link key={a.id} className="card" href="/collection">
                <div className="frame" style={{ aspectRatio: '4 / 5' }}>
                  <Image src={ASSET_IMAGES[a.id].src} alt={ASSET_IMAGES[a.id].alt} fill sizes="(max-width: 720px) 100vw, 400px" />
                  <PhTag />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <p className="eyebrow">{a.numeral}</p>
                  <h3 className="h3">{a.label}</h3>
                  <p className="body">{a.line}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section bg-green on-dark" aria-labelledby="why-title">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 640 }}>
            <p className="eyebrow on-dark">Why Pregio Crest</p>
            <h2 id="why-title" className="h2">
              Discreet. Researched. Protected.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '48px 56px' }}>
            {WHY.map((w) => (
              <div key={w.n} style={{ display: 'flex', flexDirection: 'column', gap: 18, borderTop: '1px solid rgba(212,175,99,0.55)', paddingTop: 28 }}>
                <p className="num">{w.n}</p>
                <h3 className="h3">{w.title}</h3>
                <p className="body">{w.text}</p>
              </div>
            ))}
          </div>
          <div>
            <Link className="link" href="/our-standard">
              Read Our Standard <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* REPORT TEASER */}
      <section className="section" aria-labelledby="report-title">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))', gap: '48px 88px', alignItems: 'center' }}>
          <div className="frame zoom" style={{ aspectRatio: '5 / 4' }}>
            <Image src="/assets/img/verandah.jpg" alt="Verandah of a heritage bungalow looking over the hills (placeholder image)" fill sizes="(max-width: 960px) 100vw, 560px" />
            <PhTag />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <p className="eyebrow">
              Research · <Ph>{report?.edition ?? '[Edition 2026]'}</Ph>
            </p>
            <h2 id="report-title" className="h2">
              {report?.title ?? 'The Rare Address Report'}
            </h2>
            <hr className="rule" />
            <p className="body">Our study of India&apos;s nature-led luxury homes: where they are found, how they are held, and why so few come to market.</p>
            <div style={{ paddingTop: 8 }}>
              <Link className="btn btn-primary" href="/research">
                Request the report
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OWNERS */}
      <section className="section bg-ivory" aria-labelledby="owners-title">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
          <hr className="rule" />
          <h2 id="owners-title" className="h2 italic">
            Selling a rare home? Speak to us in confidence.
          </h2>
          <p className="lead" style={{ maxWidth: 560 }}>
            No portal listings. Every buyer is vetted before they see your home.
          </p>
          <div style={{ paddingTop: 8 }}>
            <Link className="btn btn-ghost" href="/owners">
              Begin a confidential enquiry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
