import Link from 'next/link'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy, localeLabels, locales } from '../lib/i18n'

export default function LanguageSwitcher({ availableLocales = locales }) {
  const router = useRouter()
  const currentLocale = getLocale(router.locale)
  const copy = getUiCopy(currentLocale)

  return (
    <nav aria-label={copy.languageSwitcherLabel}>
      <ul className="flex gap-4 text-base font-semibold uppercase">
        {locales.map((locale) => {
          const label = (
            <>
              <span aria-hidden="true">{locale}</span>
              <span className="sr-only">{localeLabels[locale]}</span>
            </>
          )

          return (
            <li key={locale} lang={locale}>
              {locale === currentLocale ? (
                <span
                  aria-current="page"
                  className="text-teal underline decoration-lime decoration-2 underline-offset-[6px]"
                >
                  {label}
                </span>
              ) : (
                <Link
                  href={
                    availableLocales.includes(locale)
                      ? { pathname: router.pathname, query: router.query }
                      : '/'
                  }
                  locale={locale}
                  className="text-muted no-underline hover:text-teal"
                >
                  {label}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
