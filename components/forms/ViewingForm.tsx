'use client';

import { requestViewing } from '@/app/actions';
import { Tick } from '../Icons';
import { Ph } from '../Ph';
import { Consent, FormError, Honeypot, PrivacyNote, Submit, useServerForm } from './FormBits';

export function ViewingForm({ property, privacyEmail, responseTime }: { property: string; privacyEmail: string; responseTime: string }) {
  const { state, pending, formProps } = useServerForm(requestViewing);
  if (state.status === 'success') {
    return (
      <div className="confirm" role="status">
        <Tick />
        <h3 className="h3">Thank you. Your request has been received.</h3>
        <p className="body">
          An adviser will contact you within <Ph>{responseTime}</Ph> to arrange your viewing.
        </p>
      </div>
    );
  }
  return (
    <form {...formProps} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <input type="hidden" name="property" value={property} />
      <Honeypot />
      <div className="field"><label htmlFor="v-name">Full name</label><input className="input" id="v-name" name="name" autoComplete="name" required maxLength={120} /></div>
      <div className="field"><label htmlFor="v-email">Email</label><input className="input" id="v-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="v-mobile">Mobile, with country code</label><input className="input" id="v-mobile" name="mobile" type="tel" autoComplete="tel" required maxLength={20} /></div>
      <div className="field"><label htmlFor="v-dates">Preferred dates <span className="opt">(optional)</span></label><input className="input" id="v-dates" name="dates" maxLength={200} /></div>
      <div className="field">
        <label htmlFor="v-member">Private Circle member?</label>
        <select className="input" id="v-member" name="member">
          <option>Yes</option>
          <option>Not yet — I would like to join</option>
        </select>
      </div>
      <Consent formId="viewing" />
      <PrivacyNote lead="We use your details only for this request and do not share them for marketing." privacyEmail={privacyEmail} />
      <FormError state={state} />
      <Submit pending={pending}>Request a viewing</Submit>
    </form>
  );
}
