import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { randomUUID } from 'node:crypto';
import { openToken, sealToken } from './signing';
import { PREVIEW } from './preview';
import { getMember, normaliseEmail } from './store';

export const SESSION_COOKIE = 'pc_session';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const SIGN_IN_TTL_MS = 15 * 60 * 1000; // 15 minutes

interface SessionPayload {
  email: string;
  exp: number;
}

interface SignInPayload {
  email: string;
  exp: number;
  jti: string;
}

export interface CurrentMember {
  email: string;
  name: string;
}

/**
 * The signed-in, *approved* member for this request, or null.
 * The member register is checked on every request, so revoking a member takes effect at once.
 */
export const getCurrentMember = cache(async (): Promise<CurrentMember | null> => {
  if (PREVIEW) return null; // static preview: no sign-in, so no members-only data is ever rendered
  const jar = await cookies();
  const session = openToken<SessionPayload>(jar.get(SESSION_COOKIE)?.value, 'session');
  if (!session) return null;
  const member = await getMember(session.email);
  if (!member || member.status !== 'approved') return null;
  return { email: member.email, name: member.name };
});

export async function startSession(email: string) {
  const jar = await cookies();
  const exp = Date.now() + SESSION_TTL_MS;
  jar.set(SESSION_COOKIE, sealToken({ email: normaliseEmail(email), exp } satisfies SessionPayload, 'session'), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(exp),
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export function createSignInToken(email: string): string {
  return sealToken({ email: normaliseEmail(email), exp: Date.now() + SIGN_IN_TTL_MS, jti: randomUUID() } satisfies SignInPayload, 'sign-in');
}

export function readSignInToken(token: string | undefined | null): SignInPayload | null {
  return openToken<SignInPayload>(token, 'sign-in');
}
