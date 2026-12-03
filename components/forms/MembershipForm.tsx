'use client';

import Link from 'next/link';
import { requestMembershipAction } from '@/app/actions';
import { Arrow } from '../Icons';
import { Ph } from '../Ph';
import { Consent, FormError, Honeypot, PrivacyNote, Submit, useServerForm } from './FormBits';

export function MembershipForm({ privacyEmail, responseTime }: { privacyEmail: string; responseTime: string }) {
  const { state, pending, formProps } = useServerForm(requestMembershipAction);
  if (state.status === 'success') {
    return (
      <div className="confirm" role="status" style={{ maxWidth: 640 }}>
        <p className="eyebrow">Request received</p>
        <h2 className="h2" style={{ fontSize: 40 }}>Thank you.</h2>
        <p className="body">
          Our team will review your request and contact you within <Ph>{responseTime}</Ph>. Until then, everything you have shared stays private.
        </p>
        <div style={{ paddingTop: 6 }}>
          <Link className="link" href="/research">
            Meanwhile, read our research <Arrow />
          </Link>
        </div>
      </div>
    );
  }
  return (
    <form className="form" {...formProps} style={{ maxWidth: 760 }}>
      <Honeypot />
      <div className="field full"><p className="eyebrow">Request membership</p></div>
      <div className="field"><label htmlFor="m-name">Full name</label><input className="input" id="m-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="m-email">Email</label><input className="input" id="m-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="m-mobile">Mobile, with country code</label><input className="input" id="m-mobile" name="mobile" type="tel" autoComplete="tel" required maxLength={20} /></div>
      <div className="field"><label htmlFor="m-city">City</label><input className="input" id="m-city" name="city" autoComplete="address-level2" required maxLength={120} /></div>
      <div className="field full"><label htmlFor="m-country">Country of residence</label><input className="input" id="m-country" name="country" autoComplete="country-name" required maxLength={120} /></div>

      <fieldset className="field full">
        <legend className="legend" style={{ marginBottom: 10 }}>Budget band</legend>
        <div className="choices">
          <label className="choice"><input type="radio" name="budget" value="5-10" required /><span>₹5–10 cr</span></label>
          <label className="choice"><input type="radio" name="budget" value="10-25" /><span>₹10–25 cr</span></label>
          <label className="choice"><input type="radio" name="budget" value="25+" /><span>₹25 cr+</span></label>
        </div>
      </fieldset>

      <fieldset className="field full">
        <legend className="legend" style={{ marginBottom: 10 }}>I am interested in</legend>
        <div className="choices">
          <label className="choice"><input type="radio" name="interest" value="buy" required /><span>Buying</span></label>
          <label className="choice"><input type="radio" name="interest" value="sell" /><span>Selling</span></label>
          <label className="choice"><input type="radio" name="interest" value="both" /><span>Both</span></label>
        </div>
      </fieldset>

      <fieldset className="field full">
        <legend className="legend" style={{ marginBottom: 10 }}>Preferred asset class</legend>
        <div className="choices">
          <label className="choice"><input type="radio" name="asset" value="hillside" required /><span>Hillside Estates</span></label>
          <label className="choice"><input type="radio" name="asset" value="lakeside" /><span>Lakeside Enclaves</span></label>
          <label className="choice"><input type="radio" name="asset" value="forest" /><span>Forest-Edge Retreats</span></label>
          <label className="choice"><input type="radio" name="asset" value="open" /><span>Open to all</span></label>
        </div>
      </fieldset>

      <div className="field full">
        <label htmlFor="m-heard">How did you hear of us?</label>
        <select className="input" id="m-heard" name="source" required defaultValue="">
          <option value="">Select</option>
          <option>Introduced by my wealth manager</option>
          <option>Introduced by my lawyer or CA</option>
          <option>A friend or family member</option>
          <option>LinkedIn</option>
          <option>Instagram</option>
          <option>Press or research report</option>
          <option>Search</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field full"><label htmlFor="m-ref">Name of the person who introduced you <span className="opt">(optional)</span></label><input className="input" id="m-ref" name="referrer" maxLength={160} /></div>

      <Consent formId="membership" full />
      <PrivacyNote full lead="We collect only what is above and use it for your membership. We never sell or share it for marketing." privacyEmail={privacyEmail} />
      <FormError state={state} />
      <div className="full"><Submit pending={pending}>Request membership</Submit></div>
    </form>
  );
}
