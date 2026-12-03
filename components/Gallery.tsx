'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PhTag } from './PhTag';

/** Property image gallery (members only: the gallery is a gated field). */
export function Gallery({ images }: { images: { image: string; alt: string }[] }) {
  const [idx, setIdx] = useState(0);
  const current = images[idx];
  return (
    <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="frame fade" style={{ aspectRatio: '16 / 8.5' }}>
        <Image key={current.image + idx} src={current.image} alt={current.alt} fill priority={idx === 0} sizes="(max-width: 1240px) 100vw, 1112px" />
        <PhTag />
        <span className="counter">
          {idx + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 14 }}>
          {images.map((g, i) => (
            <button key={i} type="button" className="thumb" aria-pressed={i === idx} aria-label={`Show image ${i + 1} of ${images.length}`} onClick={() => setIdx(i)}>
              <Image src={g.image} alt="" fill sizes="(max-width: 720px) 20vw, 210px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
