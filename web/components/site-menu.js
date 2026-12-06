import { stegaClean } from '@sanity/client/stega'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy } from '../lib/i18n'

// Entries chosen in "Configuració del web" → Menú, in that order: pages (only
// in the languages they are published in) and links (`menuLink`, e.g.
// «Notícies» → /noticies). Internal links get the /es prefix from next/link.

function menuHref(item) {
  return item.link ? stegaClean(item.link) : `/${item.slug}`
}
export default function SiteMenu({ items }) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)
  const links =
    items?.filter(
      (item) =>
        item?.title &&
        (item.link || (item.slug && item.availableLocales?.includes(locale))),
    ) ?? []

  if (links.length === 0) return null

  return (
    <nav aria-label={copy.mainMenu}>
      <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
        {links.map((item) => {
          const href = menuHref(item)
          const path = router.asPath.split(/[?#]/)[0]
          const current = path === href || path.startsWith(`${href}/`)
          const external = /^https?:\/\//i.test(href)

          return (
            <li key={item._id}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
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
