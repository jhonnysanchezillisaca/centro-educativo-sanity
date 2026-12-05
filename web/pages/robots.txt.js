import { getSiteUrl, textResponseCacheControl } from '../lib/site-url'

// /robots.txt: allow everything except API routes, and point to the sitemap.
export async function getServerSideProps({ req, res }) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', textResponseCacheControl)
  res.end(
    `User-agent: *\nDisallow: /api/\n\nSitemap: ${getSiteUrl(req)}/sitemap.xml\n`,
  )

  return { props: {} }
}

export default function Robots() {
  return null
}
