import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openToken, sealToken, signedReportPath, verifyReportSignature } from '../lib/signing.ts';

process.env.AUTH_SECRET = 'unit-test-secret-unit-test-secret-0123456789';

test('sealed tokens round-trip and reject tampering, wrong purpose and expiry', () => {
  const t = sealToken({ email: 'a@example.com', exp: Date.now() + 60_000 }, 'session');
  assert.equal(openToken<{ email: string; exp: number }>(t, 'session')?.email, 'a@example.com');
  assert.equal(openToken(t, 'sign-in'), null, 'a session token is not a sign-in token');
  const [body, sig] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ email: 'b@example.com', exp: Date.now() + 60_000 })).toString('base64url');
  assert.equal(openToken(`${forged}.${sig}`, 'session'), null);
  assert.equal(openToken(`${body}.x${sig}`, 'session'), null);
  assert.equal(openToken(sealToken({ exp: Date.now() - 1 }, 'session'), 'session'), null);
  assert.equal(openToken('', 'session'), null);
});

test('report links are signed per report and expire', () => {
  const url = new URL(signedReportPath('cities-survey', 60_000), 'http://x');
  const exp = url.searchParams.get('exp');
  const sig = url.searchParams.get('sig');
  assert.ok(verifyReportSignature('cities-survey', exp, sig));
  assert.ok(!verifyReportSignature('rare-address-report', exp, sig), 'signature is bound to the report');
  assert.ok(!verifyReportSignature('cities-survey', String(Number(exp) + 1), sig), 'expiry cannot be extended');
  const old = new URL(signedReportPath('cities-survey', -1), 'http://x');
  assert.ok(!verifyReportSignature('cities-survey', old.searchParams.get('exp'), old.searchParams.get('sig')));
});
