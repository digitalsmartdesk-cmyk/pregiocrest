import { getLegal, getSite } from '@/lib/content';
import { Ph } from './Ph';

/** Simple text page in the wrap-narrow layout. Copy comes from counsel via the CMS. */
export async function LegalPage({ doc }: { doc: 'privacy' | 'terms' | 'disclaimer' }) {
  const [legal, site] = await Promise.all([getLegal(), getSite()]);
  const page = legal[doc];
  return (
    <main id="main">
      <section className="section" aria-labelledby="legal-title">
        <div className="wrap-narrow prose">
          <p className="eyebrow rise">Legal</p>
          <h1 id="legal-title" className="h1 rise d1">
            {page.title}
          </h1>
          <hr className="rule" />
          {page.paragraphs.map((para, i) => (
            <p key={i} className="body">
              <Ph wrap>{para}</Ph>
            </p>
          ))}
          {doc === 'privacy' && (
            <dl style={{ margin: '24px 0 0', borderBottom: '1px solid rgba(18,53,36,0.16)' }}>
              <div className="row">
                <dt>Privacy contact</dt>
                <dd><Ph>{site.contact.privacyEmail}</Ph></dd>
              </div>
              <div className="row">
                <dt>Grievance Officer</dt>
                <dd><Ph wrap>{site.contact.grievanceOfficer}</Ph></dd>
              </div>
              <div className="row">
                <dt>Notice version</dt>
                <dd>{legal.noticeVersion}</dd>
              </div>
            </dl>
          )}
        </div>
      </section>
    </main>
  );
}
