import { readFile } from 'node:fs/promises';
import { parseCatalog } from '../src/lib/catalog-schema';

try {
  const content = JSON.parse(await readFile('src/data/catalog.json', 'utf8'));
  const images = JSON.parse(await readFile('src/data/optimized-images.json', 'utf8'));
  const catalog = parseCatalog(content, Object.keys(images));
  console.log(`Content: ${catalog.rooms.length} rooms, ${catalog.packages.length} programmes, ${Object.keys(catalog.photos).length} described photographs. Catalogue is valid.`);
  const pending = [...catalog.rooms, ...catalog.packages].filter(item => !item.approved).length;
  if (pending) console.log(`${pending} demonstration entries still await owner approval. Only approved entries display capacities, features and prices.`);
} catch (error) {
  console.error('Content check failed. Update src/data/catalog.json:');
  if (error && typeof error === 'object' && 'issues' in error && Array.isArray(error.issues)) {
    for (const issue of error.issues) console.error(`- ${issue.path.join('.')}: ${issue.message}`);
  } else if (error instanceof SyntaxError) console.error('- Invalid JSON. Check commas, quotation marks and brackets.');
  else console.error('- Could not read the catalogue or image manifest. Run npm run images and try again.');
  process.exitCode = 1;
}
