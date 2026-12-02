import { Resend } from 'resend';
import { z } from 'zod';
import type { SubmissionKind } from './validation';
export const escapeHtml = (value: unknown) => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
export function emailContents(kind: SubmissionKind, record: Record<string, unknown>) {
  const fr = record.lang === 'fr';
  const reference = String(record.reference);
  const heading = kind === 'booking' ? (fr ? 'Votre demande de séjour est enregistrée' : 'Your stay enquiry is saved') : kind === 'contact' ? (fr ? 'Votre message est enregistré' : 'Your message is saved') : (fr ? 'Votre inscription est enregistrée' : 'Your signup is saved');
  const notice = kind === 'booking' ? (fr ? 'Ceci n’est pas une confirmation de réservation. Ocean Nomad doit confirmer la disponibilité, le tarif et les conditions par écrit. Aucun paiement n’a été effectué.' : 'This is not a booking confirmation. Ocean Nomad must confirm availability, pricing and terms in writing. No payment has been taken.') : (fr ? 'Merci de nous avoir écrit. Vos informations ont été enregistrées.' : 'Thank you for reaching out. Your details have been saved.');
  const details = Object.entries(record).filter(([key]) => !['emailDelivery', 'requestId', 'consent'].includes(key));
  return { subject: `${heading} · ${reference}`, text: `${heading}\n\n${notice}\n\n${details.map(([key, value]) => `${key}: ${String(value)}`).join('\n')}`, html: `<h1>${escapeHtml(heading)}</h1><p>${escapeHtml(notice)}</p><dl>${details.map(([key, value]) => `<dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd>`).join('')}</dl>` };
}
export async function notifyEmails(kind: SubmissionKind, record: Record<string, unknown>): Promise<'disabled' | 'sent' | 'failed'> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'disabled';
  const recipient = z.email().safeParse(process.env.BOOKING_NOTIFICATION_EMAIL);
  const sender = z.email().safeParse(process.env.BOOKING_FROM_EMAIL);
  if (!recipient.success || !sender.success) return 'failed';
  const content = emailContents(kind, record);
  try {
    const resend = new Resend(key);
    // Delivery attempts are independent so one failure does not prevent the other.
    const results = await Promise.allSettled([
      resend.emails.send({ from: sender.data, to: recipient.data, replyTo: String(record.email), subject: `Ocean Nomad · ${kind} · ${record.reference}`, html: content.html, text: content.text }, { idempotencyKey: `${record.reference}/notification`, signal: AbortSignal.timeout(7000) }),
      resend.emails.send({ from: sender.data, to: String(record.email), subject: content.subject, html: content.html, text: content.text }, { idempotencyKey: `${record.reference}/acknowledgment`, signal: AbortSignal.timeout(7000) }),
    ]);
    return results.every(result => result.status === 'fulfilled' && !result.value.error) ? 'sent' : 'failed';
  } catch { return 'failed'; }
}
