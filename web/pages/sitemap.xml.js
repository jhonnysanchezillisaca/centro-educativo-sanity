import { defaultLocale, localizedPath, locales } from '../lib/i18n'
import { sitemapQuery } from '../lib/queries'
import { sanityClient } from '../lib/sanity.server'
import { getSiteUrl, textResponseCacheControl } from '../lib/site-url'

// /sitemap.xml lists every published page in every language it is available
// in, with hreflang alternates. Rendered on request and cached by the CDN.

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function pageEntries(siteUrl, path, availableLocales, updatedAt) {
  const pageLocales = locales.filter((locale) =>
    availableLocales?.includes(locale),
  )
  if (pageLocales.length === 0) return []

  const xDefaultLocale = pageLocales.includes(defaultLocale)
    ? defaultLocale
    : pageLocales[0]
  const url = (locale) => escapeXml(`${siteUrl}${localizedPath(locale, path)}`)
  const alternates = [
    ...pageLocales.map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${url(locale)}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(xDefaultLocale)}"/>`,
  ].join('\n')
  const lastmod = updatedAt ? `\n    <lastmod>${updatedAt}</lastmod>` : ''

  return pageLocales.map(
    (locale) =>
      `  <url>\n    <loc>${url(locale)}</loc>${lastmod}\n${alternates}\n  </url>`,
  )
}

function buildSitemap(
  siteUrl,
  { home, news, posts = [], activities = [], socialActions = [], pages = [] },
) {
  const entries = [
    ...(home
      ? pageEntries(siteUrl, '/', home.availableLocales, home._updatedAt)
      : []),
    ...pages.flatMap(({ slug, availableLocales, _updatedAt }) =>
      pageEntries(
        siteUrl,
        `/${encodeURIComponent(slug)}`,
        availableLocales,
        _updatedAt,
      ),
    ),
    ...activities.flatMap(({ slug, availableLocales, _updatedAt }) =>
      pageEntries(
        siteUrl,
        `/activitats/${encodeURIComponent(slug)}`,
        availableLocales,
        _updatedAt,
      ),
    ),
    ...socialActions.flatMap(({ slug, availableLocales, _updatedAt }) =>
      pageEntries(
        siteUrl,
        `/accio-social/${encodeURIComponent(slug)}`,
        availableLocales,
        _updatedAt,
      ),
    ),
    ...pageEntries(siteUrl, '/noticies', locales, news?._updatedAt),
    ...posts.flatMap(({ slug, availableLocales, _updatedAt }) =>
      pageEntries(
        siteUrl,
        `/noticies/${encodeURIComponent(slug)}`,
        availableLocales,
        _updatedAt,
      ),
    ),
  ]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
}

export async function getServerSideProps({ req, res }) {
  const content = await sanityClient.fetch(sitemapQuery)

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.setHeader('Cache-Control', textResponseCacheControl)
  res.end(buildSitemap(getSiteUrl(req), content))

  return { props: {} }
}

export default function Sitemap() {
  return null
}
