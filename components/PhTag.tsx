import type { CSSProperties } from 'react';

/** "Replace with commissioned photography" tag on placeholder images. */
export function PhTag({ style }: { style?: CSSProperties }) {
  return (
    <span className="ph-tag" style={style}>
      Replace with commissioned photography
    </span>
  );
}
