/**
 * Persistence for personal data: form submissions with their consent records, the
 * member register and used sign-in tokens.
 *
 * This is a small file adapter (JSON Lines + one JSON file) so the site runs with no
 * external service. It needs a persistent, private disk (DATA_DIR). On serverless hosts,
 * replace these functions with a database adapter (e.g. Postgres) keeping the same
 * signatures. See README "Data storage".
 *
 * Plain Node only (no Next.js imports) so the admin script in /scripts can use it.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export type FormId = 'viewing' | 'report' | 'owner' | 'membership' | 'sign-in';

/** Proof of consent under the DPDP Act, 2023: stored with every submission. */
export interface ConsentRecord {
  id: string;
  formId: FormId;
  /** Purpose text exactly as shown next to the checkbox. */
  purpose: string;
  /** Version of the privacy notice in force when consent was given. */
  noticeVersion: string;
  givenAt: string;
  ip: string;
  userAgent: string;
  withdrawnAt?: string;
}

export interface Submission {
  id: string;
  formId: FormId;
  receivedAt: string;
  data: Record<string, unknown>;
  consent: ConsentRecord;
}

export type MemberStatus = 'pending' | 'approved' | 'revoked';

export interface Member {
  email: string;
  name: string;
  status: MemberStatus;
  requestedAt: string;
  approvedAt?: string;
  revokedAt?: string;
  /** Id of the membership-request submission (holds the full form and consent record). */
  submissionId?: string;
}

// DATA_DIR is runtime storage, not part of the build output.
const dataDir = () => path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || '.data');
const file = (name: string) => path.join(/*turbopackIgnore: true*/ dataDir(), name);

async function ensureDir() {
  await fs.mkdir(dataDir(), { recursive: true, mode: 0o700 });
}

// Serialise writes within this process so concurrent requests cannot interleave.
let queue: Promise<unknown> = Promise.resolve();
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const next = queue.then(fn, fn);
  queue = next.catch(() => undefined);
  return next;
}

export const normaliseEmail = (email: string) => email.trim().toLowerCase();

export function newConsent(input: Omit<ConsentRecord, 'id' | 'givenAt'>): ConsentRecord {
  return { id: randomUUID(), givenAt: new Date().toISOString(), ...input };
}

export async function saveSubmission(formId: FormId, data: Record<string, unknown>, consent: ConsentRecord): Promise<Submission> {
  const submission: Submission = { id: randomUUID(), formId, receivedAt: new Date().toISOString(), data, consent };
  await serial(async () => {
    await ensureDir();
    await fs.appendFile(file('submissions.jsonl'), JSON.stringify(submission) + '\n', { mode: 0o600 });
    await fs.appendFile(file('consents.jsonl'), JSON.stringify({ ...consent, submissionId: submission.id }) + '\n', { mode: 0o600 });
  });
  return submission;
}

export async function listSubmissions(): Promise<Submission[]> {
  try {
    const raw = await fs.readFile(file('submissions.jsonl'), 'utf8');
    return raw.split('\n').filter(Boolean).map((l) => JSON.parse(l) as Submission);
  } catch {
    return [];
  }
}

async function readMembers(): Promise<Record<string, Member>> {
  try {
    return JSON.parse(await fs.readFile(file('members.json'), 'utf8')) as Record<string, Member>;
  } catch {
    return {};
  }
}

async function writeMembers(members: Record<string, Member>) {
  await ensureDir();
  const tmp = file(`members.${process.pid}.${Date.now()}.tmp`);
  await fs.writeFile(tmp, JSON.stringify(members, null, 2), { mode: 0o600 });
  await fs.rename(tmp, file('members.json'));
}

export async function getMember(email: string): Promise<Member | undefined> {
  return (await readMembers())[normaliseEmail(email)];
}

export async function listMembers(): Promise<Member[]> {
  return Object.values(await readMembers());
}

/** A membership request creates a *pending* member. It never changes an approved or revoked member. */
export async function requestMembership(email: string, name: string, submissionId: string): Promise<Member> {
  return serial(async () => {
    const members = await readMembers();
    const key = normaliseEmail(email);
    const existing = members[key];
    if (existing && existing.status !== 'pending') return existing;
    members[key] = { email: key, name, status: 'pending', requestedAt: new Date().toISOString(), submissionId };
    await writeMembers(members);
    return members[key];
  });
}

export async function setMemberStatus(email: string, status: 'approved' | 'revoked', name?: string): Promise<Member> {
  return serial(async () => {
    const members = await readMembers();
    const key = normaliseEmail(email);
    const now = new Date().toISOString();
    const m: Member = members[key] ?? { email: key, name: name ?? '', status: 'pending', requestedAt: now };
    m.status = status;
    if (name) m.name = name;
    if (status === 'approved') m.approvedAt = now;
    if (status === 'revoked') m.revokedAt = now;
    members[key] = m;
    await writeMembers(members);
    return m;
  });
}

/** Marks a one-time token id as used. Returns false if it was already used. */
export async function consumeTokenOnce(tokenId: string, expiresAt: number): Promise<boolean> {
  return serial(async () => {
    await ensureDir();
    let used: Record<string, number> = {};
    try {
      used = JSON.parse(await fs.readFile(file('used-tokens.json'), 'utf8'));
    } catch {
      /* first use */
    }
    const now = Date.now();
    for (const [k, exp] of Object.entries(used)) if (exp < now) delete used[k];
    if (used[tokenId]) return false;
    used[tokenId] = expiresAt;
    await fs.writeFile(file('used-tokens.json'), JSON.stringify(used), { mode: 0o600 });
    return true;
  });
}
