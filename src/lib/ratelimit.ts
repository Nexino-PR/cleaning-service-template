import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let cached: Ratelimit | null = null

/**
 * Returns a configured Ratelimit instance if Upstash env vars are present,
 * or null if they are not (fail-open mode for local development).
 *
 * Limit: 5 requests per IP per hour, sliding window.
 */
export function getRatelimit(): Ratelimit | null {
  if (cached) return cached

  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN

  if (!url || !token) {
    console.warn(
      '[ratelimit] UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN not set — running fail-open (no rate limiting). This is OK locally but should NOT be the production state.'
    )
    return null
  }

  cached = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, '1 h'),
    analytics: false,
    prefix: 'dls-contact',
  })

  return cached
}
