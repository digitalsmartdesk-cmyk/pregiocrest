import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main">
      <section className="section">
        <div className="wrap-narrow" style={{ display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start' }}>
          <p className="eyebrow">Not found</p>
          <h1 className="h1">This page is not here.</h1>
          <Link className="link" href="/">
            Return home <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
