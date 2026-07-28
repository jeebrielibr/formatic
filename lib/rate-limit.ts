// ponytail: in-memory rate limiter — resets on serverless cold starts.
// Ceiling: ineffective on Vercel where each invocation may get a fresh process.
// Upgrade path: Redis or Vercel KV for persistent rate limiting.
const rateLimit = new Map<string, { count: number; resetAt: number }>();

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 20;

export function checkRateLimit(ip: string, formId: string): boolean {
  const key = `${ip}:${formId}`;
  const now = Date.now();
  const entry = rateLimit.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_REQUESTS) {
    return false;
  }

  entry.count++;
  return true;
}
