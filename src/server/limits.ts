import { createHash, randomBytes } from 'node:crypto';
export class RateLimiter {
  private entries = new Map<string, { count: number; expires: number }>();
  constructor(private maximum = 10000) {}
  take(key: string, limit: number, windowMs = 900000, now = Date.now()) {
    for (const [id, entry] of this.entries) if (entry.expires <= now) this.entries.delete(id);
    let entry = this.entries.get(key);
    if (!entry) {
      if (this.entries.size >= this.maximum) return { allowed: false, retryAfter: 60 };
      entry = { count: 0, expires: now + windowMs };
      this.entries.set(key, entry);
    }
    entry.count++;
    return { allowed: entry.count <= limit, retryAfter: Math.max(1, Math.ceil((entry.expires - now) / 1000)) };
  }
}
export const limiter = new RateLimiter();
const salt = randomBytes(32);
export const clientKey = (ip: string) => createHash('sha256').update(salt).update(ip).digest('hex');
