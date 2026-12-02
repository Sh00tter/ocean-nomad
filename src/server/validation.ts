import { z } from 'zod';
import { validPackage, validRoom } from '../data/catalog';
import { validStay } from '../lib/dates';
const oneLine = (maximum: number) => z.string().trim().max(maximum).refine(value => !/[\u0000-\u001f\u007f]/.test(value));
const common = {
  email: z.email().max(254).transform(value => value.toLowerCase()),
  consent: z.literal(true),
  lang: z.enum(['en', 'fr']),
  requestId: z.uuid(),
  website: z.string().max(200).default(''),
  turnstileToken: z.string().max(2048).default(''),
};
const guest = {
  name: oneLine(100).refine(value => value.length >= 2),
  phone: oneLine(30).refine(value => value === '' || /^\+?[\d\s().-]{6,30}$/.test(value)).default(''),
  message: z.string().trim().max(3000).refine(value => !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)).default(''),
};
export const bookingSchema = z.strictObject({
  ...common, ...guest,
  arrival: z.string().max(10), departure: z.string().max(10),
  guests: z.number().int().min(1).max(12),
  packageId: z.string().refine(value => value === '' || validPackage(value)).default(''),
  roomId: z.string().refine(value => value === '' || validRoom(value)).default(''),
  currency: z.enum(['MAD', 'EUR', 'GBP']).default('MAD'),
}).refine(data => validStay(data.arrival, data.departure), { path: ['departure'], message: 'invalid_dates' });
export const contactSchema = z.strictObject({ ...common, ...guest, subject: z.enum(['general', 'surf', 'stay', 'privacy']), message: guest.message.refine(value => value.length >= 10) });
export const newsletterSchema = z.strictObject(common);
export const schemas = { booking: bookingSchema, contact: contactSchema, newsletter: newsletterSchema };
export type SubmissionKind = keyof typeof schemas;
export type Submission = z.infer<typeof bookingSchema> | z.infer<typeof contactSchema> | z.infer<typeof newsletterSchema>;
