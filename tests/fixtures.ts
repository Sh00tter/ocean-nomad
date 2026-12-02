import { randomUUID } from 'node:crypto';
import { todayInMorocco } from '../src/lib/dates';
import { bookingSchema } from '../src/server/validation';
export function futureDate(days: number) {
  const date = new Date(`${todayInMorocco()}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
export const booking = (extra: Record<string, unknown> = {}) => bookingSchema.parse({ name: 'Test Guest', email: `guest-${randomUUID()}@example.com`, consent: true, lang: 'en', requestId: randomUUID(), website: '', turnstileToken: '', arrival: futureDate(10), departure: futureDate(17), guests: 2, packageId: 'first-wave', roomId: 'room-1', ...extra });
