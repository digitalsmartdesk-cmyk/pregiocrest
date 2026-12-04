'use client';

import Link from 'next/link';
import { startTransition, useActionState, useState, type FormEvent, type ReactNode } from 'react';
import { PREVIEW } from '@/lib/preview';
import { CONSENT_PURPOSE, HONEYPOT_FIELD, initialFormState, type FormState } from '@/lib/consent';
import type { FormId } from '@/lib/store';
import { Ph } from '../Ph';

type Action = (prev: FormState, data: FormData) => Promise<FormState>;

/**
 * Wires a form to a server action. Works without JavaScript (native form post); with
 * JavaScript it submits in place and keeps the visitor's input if the server finds an error
 * (React would otherwise reset the form after an action).
 */
export function useServerForm(action: Action) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const [previewState, setPreviewState] = useState<FormState | null>(null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (PREVIEW) {
      // Static preview: nothing is sent or stored.
      setPreviewState({ status: 'error', message: 'This is a design preview. Forms are not active here, so nothing was sent.' });
      return;
    }
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  };
  return { state: previewState ?? state, pending, formProps: { action: formAction, onSubmit } };
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor={`hp-${HONEYPOT_FIELD}`}>Leave this field empty</label>
      <input id={`hp-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

/** Required, unticked consent checkbox with the purpose-specific wording. */
export function Consent({ formId, full }: { formId: FormId; full?: boolean }) {
  return (
    <label className={`consent${full ? ' full' : ''}`}>
      <input type="checkbox" name="consent" required />
      <span>{CONSENT_PURPOSE[formId]}</span>
    </label>
  );
}

export function PrivacyNote({ lead, privacyEmail, full }: { lead: string; privacyEmail: string; full?: boolean }) {
  return (
    <p className={`privacy-note${full ? ' full' : ''}`}>
      {lead} You can withdraw consent, or ask us to correct or erase your data, at any time by writing to{' '}
      {/\[/.test(privacyEmail) ? <Ph>{privacyEmail}</Ph> : <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>}. Read our{' '}
      <Link href="/privacy">privacy notice</Link> (Digital Personal Data Protection Act, 2023).
    </p>
  );
}

/** Server-side errors, shown in place above the button (never a pop-up). */
export function FormError({ state }: { state: FormState }) {
  if (state.status !== 'error') return null;
  const fields = Object.values(state.fieldErrors ?? {});
  return (
    <div className="form-error full" role="alert">
      <p style={{ margin: 0 }}>{state.message}</p>
      {fields.length > 0 && (
        <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
          {fields.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Submit({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button type="submit" className="btn btn-primary" disabled={pending} aria-disabled={pending}>
      {children}
    </button>
  );
}
