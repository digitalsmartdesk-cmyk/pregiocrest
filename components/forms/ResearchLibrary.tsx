'use client';

import Image from 'next/image';
import { useState } from 'react';
import { requestReport } from '@/app/actions';
import type { Report } from '@/lib/content';
import { Consent, FormError, Honeypot, PrivacyNote, Submit, useServerForm } from './FormBits';

/** Report cards and the download form. Reports come from the CMS; files are never linked publicly. */
export function ResearchLibrary({ reports, privacyEmail }: { reports: Report[]; privacyEmail: string }) {
  const [report, setReport] = useState(reports[0]?.id ?? 'all');
  const { state, pending, formProps } = useServerForm(requestReport);

  return (
    <>
      <section className="section-tight" aria-label="Reports">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(460px, 100%), 1fr))', gap: '64px 48px' }}>
          {reports.map((r) => (
            <article key={r.id} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 32, alignItems: 'start' }}>
              <div className="cover on-dark">
                {r.cover && <Image className="bg" src={r.cover} alt="" fill sizes="(max-width: 720px) 100vw, 260px" />}
                <p className="eyebrow on-dark" style={{ position: 'relative', fontSize: 10 }}>
                  Pregio Crest Research
                </p>
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <hr className="rule" />
                  <p className="cover-title">{r.title}</p>
                  <p className="cover-edition">{r.edition}</p>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p className="eyebrow">{r.kind}</p>
                <h2 className="h3">{r.title}</h2>
                <p className="body">{r.summary}</p>
                <p className="small" style={{ color: '#8A6420' }}>
                  {r.meta}
                </p>
                <div style={{ paddingTop: 6 }}>
                  <a className="btn btn-ghost btn-sm" href="#request" onClick={() => setReport(r.id)}>
                    Request the report
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="request" className="section bg-ivory" aria-labelledby="req-title">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 96px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eyebrow">Download</p>
            <h2 id="req-title" className="h2">
              Request a copy
            </h2>
            <p className="body">
              Tell us a little about yourself and we will open the download straight away. Wealth managers, lawyers and CAs are welcome to share reports with
              clients.
            </p>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0 }}>
            {state.status === 'success' ? (
              <div className="confirm" role="status">
                <p className="eyebrow">Thank you</p>
                <h3 className="h3">Your report is ready.</h3>
                <p className="body">A copy has also been sent to your email.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 6 }}>
                  {(state.downloads ?? []).map((d) => (
                    <a key={d.href} className="btn btn-primary" href={d.href} rel="nofollow">
                      Download {d.title} (PDF)
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <form className="form" {...formProps}>
                <Honeypot />
                <div className="field full">
                  <label htmlFor="r-report">Report</label>
                  <select className="input" id="r-report" name="report" value={report} onChange={(e) => setReport(e.target.value)}>
                    {reports.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title}
                      </option>
                    ))}
                    {reports.length > 1 && <option value="all">{reports.length === 2 ? 'Both reports' : 'All reports'}</option>}
                  </select>
                </div>
                <div className="field"><label htmlFor="r-name">Full name</label><input className="input" id="r-name" name="name" autoComplete="name" required maxLength={120} /></div>
                <div className="field"><label htmlFor="r-email">Email</label><input className="input" id="r-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
                <div className="field">
                  <label htmlFor="r-role">You are</label>
                  <select className="input" id="r-role" name="role" required defaultValue="">
                    <option value="">Select</option>
                    <option>A buyer</option>
                    <option>An owner</option>
                    <option>A wealth manager or family office</option>
                    <option>A lawyer or CA</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="r-org">Organisation <span className="opt">(optional)</span></label><input className="input" id="r-org" name="organisation" autoComplete="organization" maxLength={160} /></div>
                <Consent formId="report" full />
                <PrivacyNote
                  full
                  lead="We collect only what is above, use it for this request, and never sell or share it for marketing."
                  privacyEmail={privacyEmail}
                />
                <FormError state={state} />
                <div className="full"><Submit pending={pending}>Get the report</Submit></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

