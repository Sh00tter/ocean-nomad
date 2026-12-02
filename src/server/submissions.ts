import { createHash, randomBytes } from 'node:crypto';
import { appendRecord } from './persistence';
import { notifyEmails } from './email';
import { verifyTurnstile } from './turnstile';
import type { Submission, SubmissionKind } from './validation';
export class SubmissionError extends Error { constructor(public status: number, public code: string) { super(code); } }
type Result = { reference: string; emailDelivery: string };
type Entry = { fingerprint: string; expires: number; result: Promise<Result> };
const byId = new Map<string, Entry>();
const byContent = new Map<string, Entry>();
export async function saveSubmission(kind: SubmissionKind, data: Submission, ip: string, dependencies = { persist: appendRecord, notify: notifyEmails, verify: verifyTurnstile }): Promise<Result> {
  const now = Date.now();
  for (const map of [byId, byContent]) for (const [key, entry] of map) if (entry.expires <= now) map.delete(key);
  const { requestId, website: _website, turnstileToken, ...details } = data;
  const fingerprint = createHash('sha256').update(JSON.stringify([kind, details])).digest('hex');
  const id = `${kind}:${requestId}`;
  const existing = byId.get(id);
  if (existing) {
    if (existing.fingerprint !== fingerprint) throw new SubmissionError(409, 'request_conflict');
    return existing.result;
  }
  const sameContent = byContent.get(fingerprint);
  if (byId.size >= 10000) throw new SubmissionError(503, 'temporarily_unavailable');
  if (sameContent) { byId.set(id, sameContent); return sameContent.result; }
  const entry: Entry = { fingerprint, expires: now + 900000, result: Promise.resolve({ reference: '', emailDelivery: '' }) };
  entry.result = Promise.resolve().then(async () => {
    if (!await dependencies.verify(turnstileToken, ip, kind)) throw new SubmissionError(400, 'verification_failed');
    const reference = `ON-${randomBytes(6).toString('hex').toUpperCase()}`;
    const record = { ...details, reference, createdAt: new Date().toISOString(), consentVersion: '2026-12-02', requestId };
    await dependencies.persist(kind, record);
    // Once persisted, provider errors can never turn this into a lost enquiry.
    const emailDelivery = await dependencies.notify(kind, record).catch(() => 'failed');
    return { reference, emailDelivery };
  });
  byId.set(id, entry);
  byContent.set(fingerprint, entry);
  try { return await entry.result; }
  catch (error) { byId.delete(id); byContent.delete(fingerprint); throw error; }
}
