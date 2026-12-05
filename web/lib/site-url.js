// Absolute origin for sitemap.xml and robots.txt. Prefer NEXT_PUBLIC_SITE_URL
// (also used for canonical URLs); fall back to the request's host.
export function getSiteUrl(req) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (configured) return configured

  const forwardedProto = req.headers['x-forwarded-proto']
  const protocol =
    (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)
      ?.split(',')[0]
      .trim() || 'https'

  return `${protocol}://${req.headers.host}`
}

// Shared CDN caching for generated text responses: fresh for an hour, then
// served stale while revalidating in the background.
export const textResponseCacheControl =
  'public, s-maxage=3600, stale-while-revalidate=86400'
