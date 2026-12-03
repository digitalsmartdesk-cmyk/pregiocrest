import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/Icons';
import { isPlaceholder, Ph } from '@/components/Ph';
import { PhTag } from '@/components/PhTag';
import { getFounders } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/about');

const col = { display: 'flex', flexDirection: 'column' } as const;

export default async function AboutPage() {
  const founders = await getFounders();
  return (
    <main id="main">
      <section className="section" aria-labelledby="about-title">
        <div className="wrap" style={{ ...col, gap: 26 }}>
          <p className="eyebrow rise">About</p>
          <h1 id="about-title" className="display rise d1" style={{ maxWidth: 1000 }}>
            A quieter way to buy and sell India&apos;s rarest homes.
          </h1>
        </div>
      </section>

      <section aria-label="Landscape" className="wrap">
        <div className="frame" style={{ aspectRatio: '21 / 8' }}>
          <Image className="drift" src="/assets/img/lake-2.jpg" alt="A still lake beneath low hills (placeholder image)" fill priority sizes="(max-width: 1240px) 100vw, 1112px" />
          <PhTag />
        </div>
      </section>

      <section className="section" aria-labelledby="phil-title">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '40px 96px', alignItems: 'start' }}>
          <div style={{ ...col, gap: 20 }}>
            <p className="eyebrow">Our philosophy</p>
            <h2 id="phil-title" className="h2 italic">
              Rare homes deserve patience.
            </h2>
          </div>
          <div style={{ ...col, gap: 22 }}>
            <p className="lead">Most property is sold in volume. The homes we work with are not. Each sits on land that took a long time to become what it is.</p>
            <p className="body">
              So we work on few transactions and give each one our full attention. We verify a home before we present it. We move every rupee through escrow. And
              we release homes privately, to people we have met.
            </p>
            <p className="body">
              For our first three years, we focus only on Signature Assets: hillside estates, lakeside enclaves and forest-edge retreats of ₹5 crore and above.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight bg-green on-dark" aria-label="Our promise">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '40px 56px' }}>
          <div style={{ ...col, gap: 10 }}>
            <h3 className="h3">Discreet</h3>
            <p className="small">Your name, your home and your plans stay private.</p>
          </div>
          <div style={{ ...col, gap: 10 }}>
            <h3 className="h3">Researched</h3>
            <p className="small">Every home is checked before it is shown.</p>
          </div>
          <div style={{ ...col, gap: 10 }}>
            <h3 className="h3">Protected</h3>
            <p className="small">Money moves through escrow, never through us.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="founders-title">
        <div className="wrap" style={{ ...col, gap: 56 }}>
          <div style={{ ...col, gap: 18 }}>
            <p className="eyebrow">The founders</p>
            <h2 id="founders-title" className="h2">
              Who you will work with
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(460px, 100%), 1fr))', gap: '64px 56px' }}>
            {founders.map((f) => (
              <article key={f.slug} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 28, alignItems: 'start' }}>
                {f.photo ? (
                  <div className="portrait">
                    <Image src={f.photo} alt={isPlaceholder(f.name) ? 'Founder portrait' : `Portrait of ${f.name}`} fill sizes="(max-width: 720px) 100vw, 240px" />
                  </div>
                ) : (
                  <div className="portrait" role="img" aria-label="Founder portrait placeholder">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <circle cx="20" cy="15" r="7" />
                      <path d="M6 36c2-8 8-12 14-12s12 4 14 12" />
                    </svg>
                    <span className="portrait-label">Founder photograph</span>
                  </div>
                )}
                <div style={{ ...col, gap: 14 }}>
                  <h3 className="h3">
                    <Ph>{f.name}</Ph>
                  </h3>
                  <p className="eyebrow" style={{ fontSize: 11 }}>
                    {f.role}
                  </p>
                  <hr className="rule" />
                  <p className="body">
                    <Ph wrap>{f.bio}</Ph>
                  </p>
                  <div>
                    <a className="link" href={f.linkedin} rel="noopener">
                      LinkedIn <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="about-cta">
        <div className="wrap-narrow" style={{ ...col, alignItems: 'center', textAlign: 'center', gap: 22 }}>
          <hr className="rule" />
          <h2 id="about-cta" className="h2">
            We would be glad to meet you.
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, paddingTop: 8 }}>
            <Link className="btn btn-primary" href="/contact">
              Contact us
            </Link>
            <Link className="btn btn-ghost" href="/private-circle">
              Join the Private Circle
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
