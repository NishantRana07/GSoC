// Cloudflare Pages Middleware — Per-IP rate limiting (no database required).
// Uses CF-Connecting-IP header to throttle abusive single-IP bursts at the edge.

const WINDOW_MS = 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 60
const ipHits = new Map()

export async function onRequest(context) {
  const ip = context.request.headers.get('CF-Connecting-IP') || 'unknown'
  const now = Date.now()
  const record = ipHits.get(ip)

  if (!record || now > record.resetAt) {
    if (ipHits.size > 5000) {
      for (const [key, val] of ipHits.entries()) {
        if (now > val.resetAt) ipHits.delete(key)
      }
    }
    ipHits.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return context.next()
  }

  record.count += 1
  if (record.count > MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((record.resetAt - now) / 1000)
    return new Response('Too Many Requests — please slow down.', {
      status: 429,
      headers: {
        'Retry-After': String(retryAfter),
        'X-RateLimit-Limit': String(MAX_REQUESTS_PER_WINDOW),
      },
    })
  }

  return context.next()
}
