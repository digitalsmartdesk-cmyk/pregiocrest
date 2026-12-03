import { ResearchLibrary } from '@/components/forms/ResearchLibrary';
import { getReports, getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('/research');

export default async function ResearchPage() {
  const [reports, site] = await Promise.all([getReports(), getSite()]);
  return (
    <main id="main">
      <section className="section" aria-labelledby="res-title" style={{ paddingBottom: 'clamp(40px, 5vw, 72px)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))', gap: '32px 96px', alignItems: 'end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eyebrow rise">Research</p>
            <h1 id="res-title" className="h1 rise d1">
              What we learn, we publish.
            </h1>
          </div>
          <p className="lead rise d2">
            Our studies of India&apos;s rare, nature-led homes and the cities their buyers live in. Each is free to download after a short form.
          </p>
        </div>
      </section>
      <ResearchLibrary reports={reports} privacyEmail={site.contact.privacyEmail} />
    </main>
  );
}
