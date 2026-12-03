import type { FormId } from './store';

/**
 * Purpose-specific consent wording, word for word from the design. The same text is shown
 * beside the checkbox and stored in each consent record, so it must not drift.
 * (The sign-in wording is new: the sign-in page was not designed. Counsel to review.)
 */
export const CONSENT_PURPOSE: Record<FormId, string> = {
  viewing: 'I consent to Pregio Crest using these details to arrange a viewing and contact me about it.',
  report: 'I consent to Pregio Crest using these details to send me this report and, if I choose to hear more, related research.',
  owner: 'I consent to Pregio Crest using these details to respond to my enquiry about selling my home.',
  membership:
    'I consent to Pregio Crest using these details to review my membership request, to contact me about it and, if accepted, to share homes that match my interests.',
  'sign-in': 'I consent to Pregio Crest using my email address to send me a sign-in link.',
};

/** Name of the hidden honeypot field. Real visitors never fill it. */
export const HONEYPOT_FIELD = 'company_website';

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  fieldErrors?: Record<string, string>;
  downloads?: { title: string; href: string }[];
};

export const initialFormState: FormState = { status: 'idle' };
