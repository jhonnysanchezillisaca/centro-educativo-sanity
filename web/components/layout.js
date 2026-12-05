import { useRouter } from 'next/router'
import Alert from './alert'
import Footer from './footer'
import Meta from './meta'
import Notification from './notification'
import SiteHeader from './site-header'
import { getLocale, getUiCopy, locales } from '../lib/i18n'

/**
 * Page shell. `site` is the result of the shared `layoutFields` projection in
 * lib/queries.js: `{ settings, homeTitle, notification }`.
 */
export default function Layout({
  availableLocales = locales,
  description,
  draftMode,
  ogImage,
  site,
  title,
  children,
}) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)
  const settings = site?.settings
  const siteName = settings?.siteName || site?.homeTitle || copy.defaultTitle
  const notification = site?.notification

  return (
    <>
      <Meta
        availableLocales={availableLocales}
        description={description || settings?.description}
        ogImage={ogImage || settings?.defaultImage}
        siteName={siteName}
        title={title}
      />
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:block focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          {copy.skipToContent}
        </a>
        <Alert draftMode={draftMode} />
        <Notification content={notification?.content} url={notification?.url} />
        <SiteHeader
          availableLocales={availableLocales}
          menu={settings?.menu}
          siteName={siteName}
        />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer settings={settings} siteName={siteName} />
      </div>
    </>
  )
}
