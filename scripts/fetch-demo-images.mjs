// Optional, one-time stock asset download. Builds never download photographs.
import { mkdir, access, writeFile } from 'node:fs/promises';
const sources = {
  surf: 'photo-1502680390469-be75c86b636f',
  coast: 'photo-1455729552865-3658a5d39692',
  room: 'photo-1611892440504-42a792e24d32',
  interior: 'photo-1600210492486-724fe5c67fb0',
  yoga: 'photo-1506126613408-eca07ce68773',
  dunes: 'photo-1509316785289-025f5b846b35',
  coastline: 'photo-1473116763249-2faaef81ccda',
  sunset: 'photo-1475924156734-496f6cac6ec1',
  food: 'photo-1511690743698-d9d85f2fbf38',
};
await mkdir('src/assets/images', { recursive: true });
await Promise.all(Object.entries(sources).map(async ([name, photo]) => {
  const target = `src/assets/images/${name}.jpg`;
  try { await access(target); return; } catch { /* New source. */ }
  const response = await fetch(`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${name === 'surf' ? 2400 : 1800}&q=85`, { signal: AbortSignal.timeout(45000) });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`Could not download ${name}`);
  await writeFile(target, Buffer.from(await response.arrayBuffer()));
  console.log(`Downloaded illustrative ${name} photograph`);
}));
await mkdir('docs', { recursive: true });
await writeFile('docs/photo-sources.json', JSON.stringify({ notice: 'Illustrative Unsplash stock images. These do not depict Ocean Nomad, its rooms, its team or confirmed services. Replace with owner-approved photographs before launch. Unsplash license: https://unsplash.com/license', sources: Object.fromEntries(Object.entries(sources).map(([name, id]) => [name, `https://images.unsplash.com/${id}`])) }, null, 2) + '\n');
