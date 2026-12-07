import sharp from 'sharp';
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const sourceDirs = ['src/assets/images', 'public/images/rooms'];
const output = 'public/images/optimized';
const settings = { widths: [320, 640, 960, 1440, 1920], quality: 82, thumbnail: 160, sharp: sharp.versions.sharp, version: 1 };
await mkdir(output, { recursive: true });
await mkdir('src/data', { recursive: true });
const manifest = {};
let generated = 0;
let reused = 0;
for (const directory of sourceDirs) {
  await mkdir(directory, { recursive: true });
  for (const filename of (await readdir(directory)).sort()) {
    if (!/\.(jpe?g|png|webp|avif)$/i.test(filename)) continue;
    const name = path.parse(filename).name;
    if (manifest[name]) throw new Error(`Image names must be unique: ${name}`);
    const buffer = await readFile(path.join(directory, filename));
    const hash = createHash('sha256').update(buffer).update(JSON.stringify(settings)).digest('hex').slice(0, 12);
    const metadata = await sharp(buffer).rotate().metadata();
    const rotated = metadata.orientation && metadata.orientation > 4;
    const width = rotated ? metadata.height : metadata.width;
    const height = rotated ? metadata.width : metadata.height;
    if (!width || !height) throw new Error(`Invalid dimensions for ${filename}`);
    const widths = [...new Set([...settings.widths.filter(w => w < width), Math.min(width, 1920)])].sort((a, b) => a - b);
    const variants = [];
    for (const targetWidth of [...widths, settings.thumbnail]) {
      const file = `${name}-${hash}-${targetWidth}.webp`;
      const target = path.join(output, file);
      try { await access(target); reused++; }
      catch { await sharp(buffer).rotate().resize({ width: targetWidth, withoutEnlargement: true }).webp({ quality: settings.quality }).toFile(target); generated++; }
      if (targetWidth !== settings.thumbnail) variants.push({ width: targetWidth, src: `/images/optimized/${file}` });
    }
    const largest = variants.at(-1);
    manifest[name] = { src: largest.src, srcSet: variants.map(v => `${v.src} ${v.width}w`).join(', '), width, height, thumbnail: `/images/optimized/${name}-${hash}-${settings.thumbnail}.webp`, variants };
  }
}
const manifestPath = 'src/data/optimized-images.json';
const serialized = JSON.stringify(manifest, null, 2) + '\n';
const previous = await readFile(manifestPath, 'utf8').catch(() => '');
if (previous !== serialized) await writeFile(manifestPath, serialized);
// A branded social image avoids implying stock accommodation is the actual villa.
const socialPath = 'public/ocean-nomad-imsouane-social-card.png';
try { await access(socialPath); }
catch {
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#F2EDE4"/><circle cx="1030" cy="110" r="240" fill="#A9C3C9"/><path d="M0 520Q150 400 300 520T600 520T900 520T1200 520" stroke="#A5BDB0" stroke-width="3" fill="none"/><text x="80" y="280" font-family="Georgia,serif" font-size="120" fill="#514034">ocean nomad</text><text x="88" y="355" font-family="sans-serif" font-size="27" letter-spacing="6" fill="#514034">IMSOUANE · MOROCCO</text><text x="88" y="430" font-family="Georgia,serif" font-size="36" font-style="italic" fill="#514034">Find your own rhythm.</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(socialPath);
}
console.log(`Images: ${generated} generated, ${reused} reused. ${Object.keys(manifest).length} sources.`);
