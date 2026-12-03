import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'pc-store-'));
const store = await import('../lib/store.ts');

test('a membership request is pending until approved, and never downgrades a member', async () => {
  const m = await store.requestMembership('New@Example.com ', 'New Person', 'sub-1');
  assert.equal(m.status, 'pending');
  assert.equal(m.email, 'new@example.com');
  await store.setMemberStatus('new@example.com', 'approved');
  const again = await store.requestMembership('new@example.com', 'New Person', 'sub-2');
  assert.equal(again.status, 'approved');
  await store.setMemberStatus('new@example.com', 'revoked');
  assert.equal((await store.getMember('NEW@example.com'))?.status, 'revoked');
});

test('one-time tokens can be used once', async () => {
  const exp = Date.now() + 60_000;
  assert.equal(await store.consumeTokenOnce('jti-1', exp), true);
  assert.equal(await store.consumeTokenOnce('jti-1', exp), false);
});

test('submissions are stored with their consent record', async () => {
  const consent = store.newConsent({ formId: 'owner', purpose: 'p', noticeVersion: 'v1', ip: '1.2.3.4', userAgent: 'ua' });
  const sub = await store.saveSubmission('owner', { name: 'A' }, consent);
  const all = await store.listSubmissions();
  const saved = all.find((s) => s.id === sub.id);
  assert.equal(saved?.consent.noticeVersion, 'v1');
  assert.ok(saved?.consent.givenAt);
});
