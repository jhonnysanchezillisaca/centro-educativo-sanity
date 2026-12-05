import Image from 'next/image'
import Link from 'next/link'
import Container from './container'
import LanguageSwitcher from './language-switcher'
import SiteMenu from './site-menu'

// Top bar: logo and site name (link to the home page), menu, languages.
// public/logo.png is the logo; replace that file to update it everywhere.
export default function SiteHeader({ availableLocales, menu, siteName }) {
  return (
    <header>
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
        <Link
          href="/"
          className="mr-auto flex items-center gap-2.5 font-serif text-2xl font-semibold no-underline"
        >
          <Image src="/logo.png" alt="" width={48} height={48} />
          <span>{siteName}</span>
        </Link>
        <SiteMenu items={menu} />
        <LanguageSwitcher availableLocales={availableLocales} />
      </Container>
    </header>
  )
}
