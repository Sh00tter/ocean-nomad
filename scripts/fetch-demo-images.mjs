// Optional, one-time stock asset download. Builds never download photographs.
import { mkdir, access, readFile, writeFile } from 'node:fs/promises';
// Share the filename/source list without rewriting owner-photo provenance.
const { sources } = JSON.parse(await readFile('docs/photo-sources.json', 'utf8'));
await mkdir('src/assets/images', { recursive: true });
await Promise.all(Object.entries(sources).map(async ([name, photo]) => {
  const target = `src/assets/images/${name}.jpg`;
  try { await access(target); return; } catch { /* New source. */ }
  const url = new URL(photo);
  url.search = new URLSearchParams({ auto: 'format', fit: 'crop', w: name === 'surfer-inside-turquoise-wave-illustration' ? '2400' : '1800', q: '85' }).toString();
  const response = await fetch(url, { signal: AbortSignal.timeout(45000) });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`Could not download ${name}`);
  await writeFile(target, Buffer.from(await response.arrayBuffer()));
  console.log(`Downloaded illustrative ${name} photograph`);
}));
