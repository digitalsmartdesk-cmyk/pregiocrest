'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { ASSET_CLASSES, assetClass, type AssetClassId } from '@/lib/asset-classes';
import { PhTag } from './PhTag';

export interface CardItem {
  slug: string;
  code: string;
  assetClass: AssetClassId;
  cardImage: string;
  cardAlt: string;
  /** Present only for signed-in members: the server never sends these to other visitors. */
  details?: { locationArea: string; facts: string };
}

const FILTERS: { id: 'all' | AssetClassId; label: string }[] = [{ id: 'all', label: 'All homes' }, ...ASSET_CLASSES.map((a) => ({ id: a.id, label: a.short }))];

/**
 * Filter bar and card grid (client: the filter is interactive). Server-rendered parts of the
 * bar (membership notice) and the sample note are passed in as slots.
 */
export function CollectionBrowser({ title, items, notice, sampleNote }: { title: string; items: CardItem[]; notice: ReactNode; sampleNote?: ReactNode }) {
  const [filter, setFilter] = useState<'all' | AssetClassId>('all');
  const shown = items.filter((p) => filter === 'all' || p.assetClass === filter);

  return (
    <>
      <section aria-label="Filter and membership" style={{ borderTop: '1px solid rgba(18,53,36,0.16)', borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px 32px', paddingTop: 20, paddingBottom: 20 }}>
          <div role="group" aria-label="Filter by asset class" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          {notice}
        </div>
      </section>

      <section className="section-tight" aria-label={`Homes in ${title}`}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {sampleNote}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(340px, 100%), 1fr))', gap: '56px 32px' }}>
            {shown.map((p) => (
              <Card key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Card({ p }: { p: CardItem }) {
  const cls = assetClass(p.assetClass).label;
  const member = !!p.details;
  return (
    <Link
      className="card"
      href={`/collection/${p.slug}`}
      aria-label={member ? `No. ${p.code}, ${cls}, ${p.details!.locationArea}` : `No. ${p.code}, ${cls}. Details for members.`}
    >
      <div className="frame" style={{ aspectRatio: '4 / 3' }}>
        {p.cardImage && <Image src={p.cardImage} alt={p.cardAlt} fill sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 400px" />}
        <PhTag />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <p className="eyebrow">{cls}</p>
          <p className="small code-no">No. {p.code}</p>
        </div>
        <div style={{ position: 'relative' }}>
          {member ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <h2 className="h3" style={{ fontSize: 26 }}>
                {p.details!.locationArea}
              </h2>
              <p className="small">{p.details!.facts}</p>
            </div>
          ) : (
            <>
              {/* Placeholder bars only: the real location and facts are not in this page. */}
              <div className="blurred" aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="gated-bar lg" style={{ height: 26 }} />
                <span className="gated-bar md" />
              </div>
              <div className="veil">
                <span className="veil-label">Members of the Private Circle see full details</span>
              </div>
            </>
          )}
        </div>
        <hr className="rule-full" />
        <p className="price">Price on request</p>
      </div>
    </Link>
  );
}
