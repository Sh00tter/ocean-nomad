import { mkdir, open, realpath, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { serverConfig } from './config';
import type { SubmissionKind } from './validation';
const filenames: Record<SubmissionKind, string> = { booking: 'bookings.jsonl', contact: 'contacts.jsonl', newsletter: 'newsletter.jsonl' };
const queues = new Map<string, Promise<void>>();
function within(parent: string, child: string) {
  const relative = path.relative(parent, child);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}
export async function storageDirectory() {
  const directory = serverConfig().dataDirectory;
  for (const root of ['public', 'dist']) if (within(path.resolve(root), directory)) throw new Error('unsafe_storage');
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const resolved = await realpath(directory);
  for (const root of ['public', 'dist']) {
    const resolvedRoot = await realpath(root).catch(() => path.resolve(root));
    if (within(resolvedRoot, resolved)) throw new Error('unsafe_storage');
  }
  await access(resolved, constants.R_OK | constants.W_OK);
  return resolved;
}
export async function appendRecord(kind: SubmissionKind, record: Record<string, unknown>) {
  const directory = await storageDirectory();
  const filename = path.join(directory, filenames[kind]);
  const previous = queues.get(filename) || Promise.resolve();
  const current = previous.catch(() => {}).then(async () => {
    const file = await open(filename, constants.O_APPEND | constants.O_CREAT | constants.O_WRONLY | (constants.O_NOFOLLOW || 0), 0o600);
    try { await file.writeFile(JSON.stringify(record) + '\n', 'utf8'); await file.sync(); }
    finally { await file.close(); }
  });
  queues.set(filename, current);
  try { await current; }
  finally { if (queues.get(filename) === current) queues.delete(filename); }
}
