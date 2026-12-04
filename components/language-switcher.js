import Link from 'next/link'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy, localeLabels, locales } from '../lib/i18n'

export default function LanguageSwitcher({ availableLocales = locales }) {
  const router = useRouter()
  const currentLocale = getLocale(router.locale)
  const copy = getUiCopy(currentLocale)

  return (
    <nav aria-label={copy.languageSwitcherLabel} className="flex justify-end">
      <ul className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-white p-1 text-xs font-bold uppercase tracking-wide">
        {locales.map((locale) => {
          const isCurrentLocale = locale === currentLocale
          const targetIsAvailable = availableLocales.includes(locale)

          return (
            <li key={locale}>
              {isCurrentLocale ? (
                <span
                  aria-current="page"
                  className="rounded-full bg-accent-7 px-3 py-1 text-cyan"
                >
                  {localeLabels[locale]}
                </span>
              ) : (
                <Link
                  href={
                    targetIsAvailable
                      ? { pathname: router.pathname, query: router.query }
                      : '/'
                  }
                  locale={locale}
                  className="rounded-full px-3 py-1 text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  {localeLabels[locale]}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
