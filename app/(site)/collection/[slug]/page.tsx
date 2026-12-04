import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewingForm } from '@/components/forms/ViewingForm';
import { Gallery } from '@/components/Gallery';
import { Arrow, Tick } from '@/components/Icons';
import { isPlaceholder, Ph } from '@/components/Ph';
import { PhTag } from '@/components/PhTag';
import { assetClass } from '@/lib/asset-classes';
import { getCurrentMember } from '@/lib/auth';
import { getCollectionSettings, getProperties, getProperty, getSite, toMemberDetails, toPublicProperty } from '@/lib/content';
import { buildMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

/** Lets the static preview pre-render every home (public view only). */
export async function generateStaticParams() {
  return (await getProperties()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProperty(slug);
  if (!p) return { title: 'Not found | Pregio Crest', robots: { index: false } };
  const cls = assetClass(p.assetClass);
  // Never include the members-only location area in metadata: it is in the public <head>.
  const lead = isPlaceholder(p.name) ? `No. ${p.code}` : p.name;
  return buildMetadata({
    path: `/collection/${slug}`,
    title: `${lead}, ${cls.label} | Pregio Crest`,
    description: `${cls.singular} in the Signature Collection. Title, environment and site verified. Price on request.`,
    noindex: true, // HANDOFF §6: little public content, and indexing increases exposure.
  });
}

/** Stand-in for a members-only value: a blurred bar, with no real text in the page. */
function Gated({ width = '9em' }: { width?: string }) {
  return (
    <>
      <span className="gated-inline blurred" aria-hidden="true" style={{ width }} />
      <span className="sr-only">Shared with members</span>
    </>
  );
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const [full, member, settings, site] = await Promise.all([getProperty(slug), getCurrentMember(), getCollectionSettings(), getSite()]);
  if (!full) notFound();

  const p = toPublicProperty(full);
  const d = member ? toMemberDetails(full) : null; // null for visitors: gated fields stay on the server
  const cls = assetClass(p.assetClass);
  const dossier = [
    { title: 'Title', note: p.dossier.title },
    { title: 'Environment', note: p.dossier.environment },
    { title: 'Site', note: p.dossier.site },
    { title: 'Ownership cost', note: p.dossier.ownershipCost },
  ];

  return (
    <main id="main">
      <section style={{ paddingTop: 40, paddingBottom: 40 }} aria-labelledby="prop-title">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <nav aria-label="Breadcrumb">
            <p className="small" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link href="/collection">{settings.title}</Link>
              <span aria-hidden="true">/</span>
              <span>{cls.label}</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">No. {p.code}</span>
            </p>
          </nav>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px 48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p className="eyebrow rise">
                {cls.label} · {d ? <Ph>{d.locationArea}</Ph> : <Gated width="10em" />}
              </p>
              <h1 id="prop-title" className="h1 rise d1">
                <Ph wrap style={{ fontStyle: 'normal' }}>
                  {p.name}
                </Ph>
              </h1>
            </div>
            <div className="rise d2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, textAlign: 'right' }}>
              <p className="price" style={{ fontSize: 26 }}>
                Price on request
              </p>
              <p className="small">No. {p.code} · Shared with members only</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Image gallery">
        {d && d.gallery.length > 0 ? (
          <Gallery images={d.gallery} />
        ) : (
          <div className="wrap">
            <div className="frame fade" style={{ aspectRatio: '16 / 8.5' }}>
              {p.cardImage && <Image src={p.cardImage} alt={p.cardAlt} fill priority sizes="(max-width: 1240px) 100vw, 1112px" />}
              <PhTag />
            </div>
          </div>
        )}
      </section>

      <section className="section" aria-label="About this home">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '64px 96px', alignItems: 'flex-start' }}>
          <div style={{ flex: '999 1 560px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 72 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <p className="eyebrow">The story</p>
              {d ? (
                <>
                  <h2 className="h2" style={{ maxWidth: 640 }}>
                    <Ph wrap>{d.headline}</Ph>
                  </h2>
                  <hr className="rule" />
                  {d.story.map((para, i) => (
                    <p key={i} className={i === 0 ? 'lead' : 'body'}>
                      <Ph wrap>{para}</Ph>
                    </p>
                  ))}
                </>
              ) : (
                <>
                  <div style={{ position: 'relative' }}>
                    <div className="blurred" aria-hidden="true">
                      <span className="gated-bar lg" style={{ height: 40 }} />
                      <span className="gated-bar md" style={{ height: 40 }} />
                      <span className="gated-bar" style={{ marginTop: 28 }} />
                      <span className="gated-bar" />
                      <span className="gated-bar md" />
                    </div>
                    <div className="veil">
                      <span className="veil-label">Members of the Private Circle see full details</span>
                    </div>
                  </div>
                  <hr className="rule" />
                  <p className="small">
                    <Link href="/private-circle">Request membership</Link> · <Link href="/members/sign-in">Sign in</Link>
                  </p>
                </>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <p className="eyebrow">Key facts</p>
              <dl style={{ margin: 0, borderTop: '1px solid rgba(18,53,36,0.16)' }}>
                <div className="fact"><dt>Built area</dt><dd>{d ? <Ph>{d.builtArea}</Ph> : <Gated />}</dd></div>
                <div className="fact"><dt>Land</dt><dd>{d ? <Ph>{d.landArea}</Ph> : <Gated />}</dd></div>
                <div className="fact"><dt>Setting</dt><dd>{d ? <Ph>{d.setting}</Ph> : <Gated width="14em" />}</dd></div>
                <div className="fact">
                  <dt>Nearest city</dt>
                  <dd>{d ? <><Ph>{d.nearestCity.name}</Ph> · <Ph>{d.nearestCity.distance}</Ph></> : <Gated width="14em" />}</dd>
                </div>
                <div className="fact">
                  <dt>Nearest airport</dt>
                  <dd>{d ? <><Ph>{d.nearestAirport.name}</Ph> · <Ph>{d.nearestAirport.distance}</Ph></> : <Gated width="14em" />}</dd>
                </div>
                <div className="fact"><dt>Asset class</dt><dd>{cls.singular}</dd></div>
              </dl>
              <p className="small">The exact address is shared after a private viewing is confirmed.</p>
            </div>
          </div>

          <aside style={{ flex: '1 1 360px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 32 }} aria-label="Dossier and viewing">
            <div style={{ background: '#F7F3EA', padding: '36px 32px', display: 'flex', flexDirection: 'column', gap: 22, borderTop: '2px solid #B8892E' }}>
              <p className="eyebrow">Dossier summary</p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
                {dossier.map((item) => (
                  <li key={item.title} style={{ display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
                    <Tick />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <p className="h4" style={{ fontSize: 12 }}>
                        {item.title} <span className="sr-only">— verified</span>
                      </p>
                      <p className="small">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="small">The full dossier is shared with members under a confidentiality agreement.</p>
            </div>

            <div id="viewing" style={{ border: '1px solid rgba(18,53,36,0.16)', padding: '36px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p className="eyebrow">By appointment</p>
                <h2 className="h3">Request a private viewing</h2>
              </div>
              <ViewingForm property={p.slug} privacyEmail={site.contact.privacyEmail} responseTime={site.responseTime} />
            </div>
          </aside>
        </div>
      </section>

      <section className="section-tight bg-ivory" aria-label="More from the Collection">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <h2 className="h3">More from {settings.title}</h2>
          <Link className="link" href="/collection">
            Back to the Collection <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
