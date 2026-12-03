'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { CONSENT_PURPOSE, HONEYPOT_FIELD, type FormState } from '@/lib/consent';
import { getLegal, getProperty, getReportFile, getReports, getSite } from '@/lib/content';
import { notifyTeam, sendMailSafely, siteUrl } from '@/lib/mail';
import { rateLimit } from '@/lib/rate-limit';
import { signedReportPath } from '@/lib/signing';
import { consumeTokenOnce, getMember, newConsent, requestMembership, saveSubmission, type FormId } from '@/lib/store';
import { createSignInToken, endSession, readSignInToken, startSession } from '@/lib/auth';

// ---------- shared ----------

const name = z.string().trim().min(1, 'Please enter your full name.').max(120);
const email = z.string().trim().toLowerCase().email('Please enter a valid email address.').max(200);
const mobile = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9 ()-]{6,19}$/, 'Please enter a mobile number with country code, for example +91 98765 43210.');
const optional = (max: number) => z.string().trim().max(max).optional().default('');
const consent = z.literal('on', { error: 'Please tick the consent box to continue.' });

const GENERIC_ERROR = 'Something went wrong. Please try again, or write to us directly.';
const RATE_LIMITED = 'Too many attempts. Please wait a few minutes and try again.';

async function requestMeta() {
  const h = await headers();
  const forwarded = process.env.TRUST_PROXY === '1' ? h.get('x-forwarded-for')?.split(',')[0]?.trim() : undefined;
  return { ip: forwarded || h.get('x-real-ip') || 'unknown', userAgent: (h.get('user-agent') || '').slice(0, 300) };
}

function fromForm(formData: FormData) {
  const out: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === 'string' && !k.startsWith('$')) out[k] = v;
  return out;
}

function fieldErrors(error: z.ZodError): FormState {
  const errs: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!errs[key]) errs[key] = issue.message;
  }
  return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors: errs };
}

type Guard = { ok: true; meta: Awaited<ReturnType<typeof requestMeta>> } | { ok: false; state: FormState };

/** Honeypot and rate limit, shared by every form. */
async function guard(formId: FormId, formData: FormData, limit = 5): Promise<Guard> {
  const meta = await requestMeta();
  if (String(formData.get(HONEYPOT_FIELD) ?? '') !== '') {
    // Looks like a bot: pretend success, store nothing.
    return { ok: false, state: { status: 'success' } };
  }
  // Per IP when the client address is known (behind a trusted proxy); per email in limitEmail().
  if (meta.ip !== 'unknown' && !rateLimit(`${formId}:ip:${meta.ip}`, limit * 3)) {
    return { ok: false, state: { status: 'error', message: RATE_LIMITED } };
  }
  return { ok: true, meta };
}

function limitEmail(formId: FormId, email: string, limit = 5): FormState | null {
  return rateLimit(`${formId}:email:${email}`, limit) ? null : { status: 'error', message: RATE_LIMITED };
}

async function record(formId: FormId, data: Record<string, unknown>, meta: Awaited<ReturnType<typeof requestMeta>>) {
  const { noticeVersion } = await getLegal();
  const consentRecord = newConsent({ formId, purpose: CONSENT_PURPOSE[formId], noticeVersion, ip: meta.ip, userAgent: meta.userAgent });
  return saveSubmission(formId, data, consentRecord);
}

const plain = (s: string) => s.replace(/^\[(.*)\]$/, '$1');

async function responseTime() {
  return plain((await getSite()).responseTime);
}

// ---------- Private viewing (property page) ----------

const viewingSchema = z.object({
  property: z.string().min(1).max(80),
  name,
  email,
  mobile,
  dates: optional(200),
  member: z.enum(['Yes', 'Not yet — I would like to join']),
  consent,
});

export async function requestViewing(_prev: FormState, formData: FormData): Promise<FormState> {
  const g = await guard('viewing', formData);
  if (!g.ok) return g.state;
  const parsed = viewingSchema.safeParse(fromForm(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const limited = limitEmail('viewing', parsed.data.email);
  if (limited) return limited;
  const property = await getProperty(parsed.data.property);
  if (!property) return { status: 'error', message: GENERIC_ERROR };
  try {
    const { consent: _c, ...data } = parsed.data;
    const sub = await record('viewing', { ...data, propertyCode: property.code }, g.meta);
    await notifyTeam(`Private viewing request: No. ${property.code}`, { Home: `No. ${property.code} (${property.slug})`, ...data, Submission: sub.id }, data.email);
    await sendMailSafely({
      to: data.email,
      subject: 'Your viewing request — Pregio Crest',
      text: `Thank you, ${data.name}. Your request to view No. ${property.code} has been received.\n\nAn adviser will contact you within ${await responseTime()} to arrange your viewing.\n\nPregio Crest`,
    });
    return { status: 'success' };
  } catch (err) {
    console.error('[viewing]', err);
    return { status: 'error', message: GENERIC_ERROR };
  }
}

// ---------- Report download (Research) ----------

const REPORT_ROLES = ['A buyer', 'An owner', 'A wealth manager or family office', 'A lawyer or CA', 'Other'] as const;

const reportSchema = z.object({
  report: z.string().min(1).max(80),
  name,
  email,
  role: z.enum(REPORT_ROLES, { error: 'Please choose one.' }),
  organisation: optional(160),
  consent,
});

const PAGE_LINK_TTL = 15 * 60 * 1000; // 15 minutes
const EMAIL_LINK_TTL = 48 * 60 * 60 * 1000; // 48 hours

export async function requestReport(_prev: FormState, formData: FormData): Promise<FormState> {
  const g = await guard('report', formData, 8);
  if (!g.ok) return g.state;
  const parsed = reportSchema.safeParse(fromForm(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const limited = limitEmail('report', parsed.data.email, 8);
  if (limited) return limited;
  const reports = await getReports();
  const chosen = parsed.data.report === 'all' ? reports : reports.filter((r) => r.id === parsed.data.report);
  if (chosen.length === 0) return { status: 'error', message: GENERIC_ERROR };
  try {
    const { consent: _c, ...data } = parsed.data;
    const sub = await record('report', { ...data, reports: chosen.map((r) => r.id) }, g.meta);
    await notifyTeam('Report download', { Reports: chosen.map((r) => r.title).join(', '), ...data, Submission: sub.id }, data.email);
    const available = await Promise.all(chosen.map(async (r) => ({ r, file: await getReportFile(r.id) })));
    const emailLinks = available.map(({ r, file }) =>
      file ? `${r.title}: ${siteUrl()}${signedReportPath(r.id, EMAIL_LINK_TTL)}` : `${r.title}: we will send this when it is published.`,
    );
    await sendMailSafely({
      to: data.email,
      subject: chosen.length > 1 ? 'Your reports — Pregio Crest' : `${chosen[0].title} — Pregio Crest`,
      text: `Thank you, ${data.name}.\n\n${emailLinks.join('\n')}\n\nEach link works for 48 hours.\n\nPregio Crest`,
    });
    return {
      status: 'success',
      downloads: chosen.map((r) => ({ title: r.title, href: signedReportPath(r.id, PAGE_LINK_TTL) })),
    };
  } catch (err) {
    console.error('[report]', err);
    return { status: 'error', message: GENERIC_ERROR };
  }
}

// ---------- Owner enquiry ----------

const ownerSchema = z.object({
  name,
  email,
  mobile,
  area: z.string().trim().min(1, 'Please enter a general area.').max(120),
  type: z.enum(['Hillside estate', 'Lakeside home', 'Forest-edge retreat', 'Other'], { error: 'Please choose one.' }),
  timing: z.enum(['Within 6 months', 'In 6 to 12 months', 'Not yet decided']),
  message: optional(3000),
  contact: z.enum(['call', 'email', 'whatsapp']),
  consent,
});

export async function sendOwnerEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const g = await guard('owner', formData);
  if (!g.ok) return g.state;
  const parsed = ownerSchema.safeParse(fromForm(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const limited = limitEmail('owner', parsed.data.email);
  if (limited) return limited;
  try {
    const { consent: _c, ...data } = parsed.data;
    const sub = await record('owner', data, g.meta);
    await notifyTeam('Confidential owner enquiry', { ...data, Submission: sub.id }, data.email);
    await sendMailSafely({
      to: data.email,
      subject: 'Your enquiry — Pregio Crest',
      text: `Thank you, ${data.name}. Your enquiry is with us, in confidence.\n\nA senior adviser will contact you within ${await responseTime()}, by the method you chose.\n\nPregio Crest`,
    });
    return { status: 'success' };
  } catch (err) {
    console.error('[owner]', err);
    return { status: 'error', message: GENERIC_ERROR };
  }
}

// ---------- Private Circle membership ----------

const SOURCES = [
  'Introduced by my wealth manager',
  'Introduced by my lawyer or CA',
  'A friend or family member',
  'LinkedIn',
  'Instagram',
  'Press or research report',
  'Search',
  'Other',
] as const;

const membershipSchema = z.object({
  name,
  email,
  mobile,
  city: z.string().trim().min(1, 'Please enter your city.').max(120),
  country: z.string().trim().min(1, 'Please enter your country of residence.').max(120),
  budget: z.enum(['5-10', '10-25', '25+'], { error: 'Please choose a budget band.' }),
  interest: z.enum(['buy', 'sell', 'both'], { error: 'Please choose one.' }),
  asset: z.enum(['hillside', 'lakeside', 'forest', 'open'], { error: 'Please choose one.' }),
  source: z.enum(SOURCES, { error: 'Please choose one.' }),
  referrer: optional(160),
  consent,
});

export async function requestMembershipAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const g = await guard('membership', formData);
  if (!g.ok) return g.state;
  const parsed = membershipSchema.safeParse(fromForm(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const limited = limitEmail('membership', parsed.data.email);
  if (limited) return limited;
  try {
    const { consent: _c, ...data } = parsed.data;
    const sub = await record('membership', data, g.meta);
    // Creates a *pending* request. An admin approves it (npm run members -- approve <email>).
    await requestMembership(data.email, data.name, sub.id);
    await notifyTeam('Private Circle membership request (pending review)', { ...data, Submission: sub.id, Approve: `npm run members -- approve ${data.email}` }, data.email);
    await sendMailSafely({
      to: data.email,
      subject: 'Your membership request — Pregio Crest',
      text: `Thank you, ${data.name}.\n\nOur team will review your request and contact you within ${await responseTime()}. Until then, everything you have shared stays private.\n\nPregio Crest`,
    });
    return { status: 'success' };
  } catch (err) {
    console.error('[membership]', err);
    return { status: 'error', message: GENERIC_ERROR };
  }
}

// ---------- Member sign-in (passwordless email link) ----------

const signInSchema = z.object({ email, consent });

export async function requestSignInLink(_prev: FormState, formData: FormData): Promise<FormState> {
  const g = await guard('sign-in', formData);
  if (!g.ok) return g.state;
  const parsed = signInSchema.safeParse(fromForm(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const limited = limitEmail('sign-in', parsed.data.email);
  if (limited) return limited;
  try {
    const member = await getMember(parsed.data.email);
    // Same response whether or not the address is a member, so membership cannot be probed.
    if (member?.status === 'approved') {
      await record('sign-in', { email: parsed.data.email }, g.meta);
      const link = `${siteUrl()}/members/verify?token=${encodeURIComponent(createSignInToken(member.email))}`;
      await sendMailSafely({
        to: member.email,
        subject: 'Your sign-in link — Pregio Crest',
        text: `Use this link to sign in to the Private Circle. It works once and expires in 15 minutes.\n\n${link}\n\nIf you did not ask to sign in, you can ignore this email.\n\nPregio Crest`,
      });
    }
    return { status: 'success' };
  } catch (err) {
    console.error('[sign-in]', err);
    return { status: 'error', message: GENERIC_ERROR };
  }
}

export async function completeSignIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const token = readSignInToken(String(formData.get('token') ?? ''));
  const expired: FormState = { status: 'error', message: 'This sign-in link has expired or has already been used. Please request a new one.' };
  if (!token) return expired;
  const member = await getMember(token.email);
  if (!member || member.status !== 'approved') return expired;
  if (!(await consumeTokenOnce(token.jti, token.exp))) return expired;
  await startSession(member.email);
  redirect('/collection');
}

export async function signOut() {
  await endSession();
  redirect('/collection');
}
