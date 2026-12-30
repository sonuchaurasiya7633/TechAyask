// Centralized in-memory rate limiter, input sanitizer, and zero-friction anti-spam shield

const rateStore = globalThis.__techayaskRateStore || new Map();
if (!globalThis.__techayaskRateStore) {
  globalThis.__techayaskRateStore = rateStore;
}

export function getClientIp(request) {
  const forwarded = request?.headers?.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = request?.headers?.get('x-real-ip') || request?.headers?.get('cf-connecting-ip');
  return (realIp || 'unknown').trim();
}

export function checkRateLimit({ key, max = 5, windowMs = 15 * 60 * 1000 }) {
  const now = Date.now();

  // Periodic cleanup to prevent unbounded growth
  if (rateStore.size > 2000) {
    for (const [k, entry] of rateStore.entries()) {
      if (now > entry.resetAt) rateStore.delete(k);
    }
  }

  const current = rateStore.get(key);
  if (!current || now > current.resetAt) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: max - 1, retryAfterSec: 0 };
  }

  if (current.count >= max) {
    const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  current.count += 1;
  rateStore.set(key, current);
  return { allowed: true, remaining: Math.max(0, max - current.count), retryAfterSec: 0 };
}

export function sanitizeText(value, maxLength = 500) {
  return String(value ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

const SPAM_PATTERNS = [
  /ran a check on the back\s*end/i,
  /majority of the seo steps/i,
  /found several errors.*seo/i,
  /without proper seo.*might not show up/i,
  /first page of google/i,
  /guaranteed\s+(#1|first page|top)\s+rank/i,
  /buy\s+(quality\s+)?backlinks/i,
  /guest\s+post(ing)?\s+(service|opportunity)/i,
  /crypto\s+(recovery|investment|signal)/i,
  /casino|porn|viagra|cialis|escort/i,
  /whatsapp\s+marketing\s+blast/i,
  /domain\s+authority\s+boost/i,
  /we noticed your (website|site) (is not|isn't) ranking/i,
  /i'll call to go over what we found/i,
];

export function detectLeadSpam({ name, email, phone, brief, honeypot, startedAt }) {
  // 1. Invisible honeypot trap (real users never fill this)
  if (honeypot && String(honeypot).trim().length > 0) {
    return { isSpam: true, reason: 'honeypot' };
  }

  // 2. Super-human submit speed check (< 2 seconds since form mount)
  const ts = Number(startedAt);
  if (Number.isFinite(ts) && ts > 0) {
    const elapsed = Date.now() - ts;
    if (elapsed >= 0 && elapsed < 1800) {
      return { isSpam: true, reason: 'too_fast' };
    }
  }

  // 3. Known automated SEO/solicitation spam templates
  const combined = `${name} ${email} ${brief}`;
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(combined)) {
      return { isSpam: true, reason: 'spam_template' };
    }
  }

  // 4. Excessive URLs inside short inquiry brief (classic link spam)
  const urlMatches = brief.match(/https?:\/\/|www\./gi) || [];
  if (urlMatches.length >= 2) {
    return { isSpam: true, reason: 'excessive_urls' };
  }

  // 5. Suspiciously long robotic cold-email pitch with no real phone number
  const digits = phone.replace(/\D/g, '');
  if (brief.length > 350 && digits.length < 7 && /seo|rank|google|traffic|audit/i.test(brief)) {
    return { isSpam: true, reason: 'cold_pitch_no_phone' };
  }

  return { isSpam: false, reason: null };
}

export function isAllowedOrigin(request) {
  if (process.env.NODE_ENV !== 'production') return true;
  const origin = request.headers.get('origin') || '';
  const referer = request.headers.get('referer') || '';
  const check = origin || referer;
  if (!check) return true;
  return (
    check.includes('techayask.com') ||
    check.includes('amplifyapp.com') ||
    check.includes('amplify.app') ||
    check.includes('localhost')
  );
}
