import Link from 'next/link'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy } from '../lib/i18n'

// Pages chosen in "Configuració del web" → Menú, in that order. A page only
// appears in the languages it is published in. Styling is revisited in step 4.
export default function SiteMenu({ items }) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)
  const links =
    items?.filter(
      (item) =>
        item?.slug && item.title && item.availableLocales?.includes(locale),
    ) ?? []

  if (links.length === 0) return null

  return (
    <nav aria-label={copy.mainMenu}>
      <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
        {links.map((item) => {
          const href = `/${item.slug}`
          const current = router.asPath.split(/[?#]/)[0] === href

          return (
            <li key={item._id}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`no-underline decoration-lime decoration-2 underline-offset-[6px] hover:text-teal hover:underline ${current ? 'text-teal underline' : ''}`}
              >
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
