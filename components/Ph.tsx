import type { CSSProperties, ReactNode } from 'react';

/** True when the value is (or contains) a [bracketed] placeholder still owed by the client. */
export const isPlaceholder = (s: string | undefined | null) => !!s && /\[[^\]]+\]/.test(s);

/**
 * Renders CMS text. While it still holds a [bracketed] placeholder it is highlighted in gold
 * (`.placeholder`), as in the design; once real text is supplied it renders plainly.
 */
export function Ph({ children, wrap, style, force }: { children: string; wrap?: boolean; style?: CSSProperties; force?: boolean }) {
  if (!force && !isPlaceholder(children)) return <>{children}</>;
  return (
    <span className="placeholder" style={wrap ? { whiteSpace: 'normal', ...style } : style}>
      {children}
    </span>
  );
}

/** Always-highlighted placeholder for design copy that is not yet in the CMS. */
export function Todo({ children, wrap }: { children: ReactNode; wrap?: boolean }) {
  return (
    <span className="placeholder" style={wrap ? { whiteSpace: 'normal' } : undefined}>
      {children}
    </span>
  );
}
