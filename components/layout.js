import { useRouter } from 'next/router'
import Alert from './alert'
import Container from './container'
import LanguageSwitcher from './language-switcher'
import Meta from './meta'
import Notification from './notification'
import { getLocale, getUiCopy, locales } from '../lib/i18n'

export default function Layout({
  availableLocales = locales,
  description,
  draftMode,
  notification,
  ogImage,
  title,
  children,
}) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)

  return (
    <>
      <Meta
        availableLocales={availableLocales}
        description={description}
        ogImage={ogImage}
        title={title}
      />
      <div className="min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:block focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          {copy.skipToContent}
        </a>
        <Alert draftMode={draftMode} />
        <Notification content={notification?.content} url={notification?.url} />
        <Container>
          <div className="py-4">
            <LanguageSwitcher availableLocales={availableLocales} />
          </div>
        </Container>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  )
}
