'use client';

import Link from 'next/link';
import { completeSignIn, requestSignInLink } from '@/app/actions';
import { Consent, FormError, Honeypot, PrivacyNote, Submit, useServerForm } from './FormBits';

export function SignInForm({ privacyEmail }: { privacyEmail: string }) {
  const { state, pending, formProps } = useServerForm(requestSignInLink);
  if (state.status === 'success') {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Check your email</p>
        <h2 className="h3">If this address belongs to a member, a sign-in link is on its way.</h2>
        <p className="body">The link works once and expires in 15 minutes.</p>
      </div>
    );
  }
  return (
    <form {...formProps} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Honeypot />
      <div className="field">
        <label htmlFor="s-email">Email</label>
        <input className="input" id="s-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <Consent formId="sign-in" />
      <PrivacyNote lead="We use your email only to sign you in." privacyEmail={privacyEmail} />
      <FormError state={state} />
      <div>
        <Submit pending={pending}>Send me a sign-in link</Submit>
      </div>
    </form>
  );
}

/** Second step: a button, so that email link scanners cannot use up the one-time link. */
export function CompleteSignInForm({ token }: { token: string }) {
  const { state, pending, formProps } = useServerForm(completeSignIn);
  return (
    <form {...formProps} style={{ display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start' }}>
      <input type="hidden" name="token" value={token} />
      {state.status === 'error' && (
        <div className="form-error" role="alert">
          <p style={{ margin: 0 }}>
            {state.message} <Link href="/members/sign-in">Request a new link</Link>.
          </p>
        </div>
      )}
      <Submit pending={pending}>Sign in to the Private Circle</Submit>
    </form>
  );
}
