export function TickSvg() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 6.5l2.5 2.5L10 3.5" />
    </svg>
  );
}

export function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <TickSvg />
    </span>
  );
}

export const Arrow = () => <span aria-hidden="true">→</span>;

export function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8A6420" strokeWidth="1.3" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function EscrowArrow() {
  return (
    <svg width="28" height="12" viewBox="0 0 28 12" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M0 6h26M21 1l5 5-5 5" />
    </svg>
  );
}
