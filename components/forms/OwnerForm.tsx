'use client';

import { sendOwnerEnquiry } from '@/app/actions';
import { Ph } from '../Ph';
import { Consent, FormError, Honeypot, PrivacyNote, Submit, useServerForm } from './FormBits';

export function OwnerForm({ privacyEmail, responseTime }: { privacyEmail: string; responseTime: string }) {
  const { state, pending, formProps } = useServerForm(sendOwnerEnquiry);
  if (state.status === 'success') {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Received</p>
        <h3 className="h3">Thank you. Your enquiry is with us, in confidence.</h3>
        <p className="body">
          A senior adviser will contact you within <Ph>{responseTime}</Ph>, by the method you chose.
        </p>
      </div>
    );
  }
  return (
    <form className="form" {...formProps}>
      <Honeypot />
      <div className="field"><label htmlFor="o-name">Full name</label><input className="input" id="o-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="o-email">Email</label><input className="input" id="o-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="o-mobile">Mobile, with country code</label><input className="input" id="o-mobile" name="mobile" type="tel" autoComplete="tel" required maxLength={20} /></div>
      <div className="field"><label htmlFor="o-area">Location area</label><input className="input" id="o-area" name="area" placeholder="e.g. Coonoor, Nilgiris" required maxLength={120} /></div>
      <div className="field">
        <label htmlFor="o-type">Type of home</label>
        <select className="input" id="o-type" name="type" required defaultValue="">
          <option value="">Select</option>
          <option>Hillside estate</option>
          <option>Lakeside home</option>
          <option>Forest-edge retreat</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="o-time">When might you sell?</label>
        <select className="input" id="o-time" name="timing">
          <option>Within 6 months</option>
          <option>In 6 to 12 months</option>
          <option>Not yet decided</option>
        </select>
      </div>
      <div className="field full"><label htmlFor="o-msg">Anything you would like us to know <span className="opt">(optional)</span></label><textarea className="input" id="o-msg" name="message" maxLength={3000} /></div>
      <fieldset className="field full">
        <legend className="legend" style={{ marginBottom: 10 }}>How should we contact you?</legend>
        <div className="choices">
          <label className="choice"><input type="radio" name="contact" value="call" defaultChecked /><span>Call</span></label>
          <label className="choice"><input type="radio" name="contact" value="email" /><span>Email</span></label>
          <label className="choice"><input type="radio" name="contact" value="whatsapp" /><span>WhatsApp</span></label>
        </div>
      </fieldset>
      <Consent formId="owner" full />
      <PrivacyNote
        full
        lead="Your enquiry is seen only by our advisers. We use your details for this purpose alone and never sell or share them."
        privacyEmail={privacyEmail}
      />
      <FormError state={state} />
      <div className="full"><Submit pending={pending}>Send in confidence</Submit></div>
    </form>
  );
}
