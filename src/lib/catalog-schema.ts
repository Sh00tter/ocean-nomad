import { z } from 'zod';

const text = z.string().trim().min(1).max(2000);
const bilingual = z.strictObject({ en: text, fr: text });
const identifier = z.string().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const priced = {
  priceMAD: z.number().nonnegative().multipleOf(0.01).nullable(),
  priceDetails: bilingual.nullable(),
};
const room = z.strictObject({
  id: identifier, approved: z.boolean(), name: bilingual, description: bilingual,
  capacity: z.number().int().positive().nullable(), features: z.array(bilingual).max(30),
  ...priced, images: z.array(identifier).min(1).max(30),
});
const programme = z.strictObject({
  id: identifier, approved: z.boolean(), category: z.enum(['learn', 'progress', 'balance']),
  name: bilingual, description: bilingual, duration: bilingual.nullable(),
  inclusions: z.array(bilingual).max(30), ...priced,
});
const schema = z.strictObject({
  photos: z.record(identifier, z.strictObject({ alt: bilingual, illustrative: z.boolean() })),
  rooms: z.array(room).min(1), packages: z.array(programme).min(1),
});
export type Catalog = z.infer<typeof schema>;

export function parseCatalog(value: unknown, imageNames: readonly string[]): Catalog {
  const available = new Set(imageNames);
  return schema.superRefine((catalog, context) => {
    const issue = (path: (string | number)[], message: string) => context.addIssue({ code: 'custom', path, message });
    for (const kind of ['rooms', 'packages'] as const) {
      const ids = new Set<string>();
      catalog[kind].forEach((item, index) => {
        if (ids.has(item.id)) issue([kind, index, 'id'], 'IDs must be unique within this list.');
        ids.add(item.id);
        if (item.priceMAD !== null && item.priceDetails === null) issue([kind, index, 'priceDetails'], 'Explain the price basis and inclusions in English and French before publishing a price.');
      });
    }
    for (const image of Object.keys(catalog.photos)) {
      if (!available.has(image)) issue(['photos', image], 'Optimized image is missing. Add the source photograph and run npm run images.');
    }
    catalog.rooms.forEach((item, index) => item.images.forEach((image, position) => {
      if (!Object.hasOwn(catalog.photos, image)) issue(['rooms', index, 'images', position], 'Add English/French descriptions and illustration status under photos.');
    }));
  }).parse(value);
}
