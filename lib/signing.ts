/** HMAC signing for sessions, sign-in links and report download links. Plain Node only. */
import { createHmac, timingSafeEqual } from 'node:crypto';

const DEV_SECRET = 'dev-only-secret-change-me-dev-only-secret-change-me';

export function getSecret(): string {
  const s = process.env.AUTH_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') {
    throw new Error('AUTH_SECRET must be set (32+ characters) in production.');
  }
  return DEV_SECRET;
}

export const b64url = (s: string | Buffer) => Buffer.from(s).toString('base64url');
export const fromB64url = (s: string) => Buffer.from(s, 'base64url').toString('utf8');

export function sign(value: string, purpose: string): string {
  return createHmac('sha256', getSecret()).update(`${purpose}\n${value}`).digest('base64url');
}

export function verify(value: string, signature: string, purpose: string): boolean {
  const expected = Buffer.from(sign(value, purpose));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Encodes a JSON payload as `<base64url payload>.<signature>`. */
export function sealToken(payload: object, purpose: string): string {
  const body = b64url(JSON.stringify(payload));
  return `${body}.${sign(body, purpose)}`;
}

export function openToken<T extends { exp: number }>(token: string | undefined | null, purpose: string): T | null {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig || !verify(body, sig, purpose)) return null;
  try {
    const payload = JSON.parse(fromB64url(body)) as T;
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Signed, expiring download URL for a report. */
export function signedReportPath(reportId: string, ttlMs: number): string {
  const exp = Date.now() + ttlMs;
  const sig = sign(`${reportId}:${exp}`, 'report');
  return `/api/reports/${encodeURIComponent(reportId)}?exp=${exp}&sig=${sig}`;
}

export function verifyReportSignature(reportId: string, exp: string | null, sig: string | null): boolean {
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return verify(`${reportId}:${exp}`, sig, 'report');
}
