import { useRouter } from 'next/router'
import Alert from './alert'
import Container from './container'
import Footer from './footer'
import Header from './header'
import LanguageSwitcher from './language-switcher'
import Meta from './meta'
import Notification from './notification'
import SiteMenu from './site-menu'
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
  showHeader = true,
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
          className="sr-only focus:not-sr-only focus:block focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          {copy.skipToContent}
        </a>
        <Alert draftMode={draftMode} />
        <Notification content={notification?.content} url={notification?.url} />
        <Container>
          <div className="flex items-center justify-between gap-4 py-4">
            <SiteMenu items={settings?.menu} />
            <div className="ml-auto">
              <LanguageSwitcher availableLocales={availableLocales} />
            </div>
          </div>
        </Container>
        <main id="main-content" tabIndex={-1} className="flex-1">
          {showHeader && (
            <Container>
              <Header title={siteName} />
            </Container>
          )}
          {children}
        </main>
        <Footer settings={settings} siteName={siteName} />
      </div>
    </>
  )
}
