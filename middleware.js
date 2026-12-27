// Vercel Edge Middleware — Sliding-window IP rate limiter (no database required).
// Protects hosted static/edge routes against single-IP request floods (e.g. 23k+ requests).
// Note: State is per edge isolate; for strict global cross-region limits, pair with
// Cloudflare WAF Rate Limiting Rules or Upstash Redis.

const WINDOW_MS = 60 * 1000 // 1 minute
const MAX_REQUESTS_PER_WINDOW = 60 // 60 req/min per IP

const ipStore = new Map()

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    'unknown'
  )
}

export const config = {
  matcher: '/(.*)',
}

export default function middleware(request) {
  const ip = getClientIp(request)
  const now = Date.now()
  const entry = ipStore.get(ip)

  if (!entry || now > entry.resetAt) {
    // Prune map occasionally to prevent unbounded memory growth
    if (ipStore.size > 5000) {
      for (const [key, val] of ipStore.entries()) {
        if (now > val.resetAt) ipStore.delete(key)
      }
    }
    ipStore.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return
  }

  entry.count += 1

  if (entry.count > MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000)
    return new Response(
      JSON.stringify({
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please slow down and try again shortly.',
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(MAX_REQUESTS_PER_WINDOW),
          'X-RateLimit-Remaining': '0',
        },
      }
    )
  }
}
