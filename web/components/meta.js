import Head from 'next/head'
import { stegaClean } from '@sanity/client/stega'
import { useRouter } from 'next/router'
import { urlForImage } from '../lib/sanity'
import {
  getLocale,
  getUiCopy,
  localizedPath,
  locales,
  openGraphLocales,
} from '../lib/i18n'

export default function Meta({
  availableLocales = locales,
  description,
  ogImage,
  siteName,
  title,
}) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)
  const cleanSiteName = stegaClean(siteName || copy.defaultTitle)
  const cleanTitle = stegaClean(title || cleanSiteName)
  // "Page · Site", except on pages whose title already is the site name.
  const documentTitle =
    cleanTitle === cleanSiteName
      ? cleanTitle
      : `${cleanTitle} · ${cleanSiteName}`
  const cleanDescription = stegaClean(description || copy.defaultDescription)
  const socialImage = ogImage
    ? urlForImage(ogImage).width(1200).height(630).fit('crop').url()
    : null

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  const path = (router.asPath || '/').split(/[?#]/)[0] || '/'
  const canonicalUrl = siteUrl
    ? `${siteUrl}${localizedPath(locale, path)}`
    : null
  const publishedLocales = locales.filter((availableLocale) =>
    availableLocales?.includes(availableLocale),
  )
  const xDefaultLocale = publishedLocales.includes('ca')
    ? 'ca'
    : publishedLocales[0]

  return (
    <Head>
      <title>{documentTitle}</title>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/favicon/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon/favicon-16x16.png"
      />
      <link rel="manifest" href="/favicon/site.webmanifest" />
      <link rel="shortcut icon" href="/favicon/favicon.ico" />
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="msapplication-config" content="/favicon/browserconfig.xml" />
      <meta name="theme-color" content="#000000" />
      <meta name="description" content={cleanDescription} />
      <meta property="og:title" content={cleanTitle} />
      <meta property="og:site_name" content={cleanSiteName} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content={cleanDescription} />
      <meta property="og:locale" content={openGraphLocales[locale]} />
      {publishedLocales
        .filter((availableLocale) => availableLocale !== locale)
        .map((availableLocale) => (
          <meta
            key={`og-locale-${availableLocale}`}
            property="og:locale:alternate"
            content={openGraphLocales[availableLocale]}
          />
        ))}
      {canonicalUrl && (
        <>
          <link rel="canonical" href={canonicalUrl} />
          <meta property="og:url" content={canonicalUrl} />
          {publishedLocales.map((availableLocale) => (
            <link
              key={`hreflang-${availableLocale}`}
              rel="alternate"
              hrefLang={availableLocale}
              href={`${siteUrl}${localizedPath(availableLocale, path)}`}
            />
          ))}
          {xDefaultLocale && (
            <link
              rel="alternate"
              hrefLang="x-default"
              href={`${siteUrl}${localizedPath(xDefaultLocale, path)}`}
            />
          )}
        </>
      )}
      {socialImage && (
        <meta key="ogImage" property="og:image" content={socialImage} />
      )}
    </Head>
  )
}
