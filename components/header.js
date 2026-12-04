import Link from 'next/link'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy } from '../lib/i18n'

export default function Header({ title }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const displayTitle = title || copy.defaultTitle

  return (
    <div className="mb-20 mt-8 text-2xl font-bold leading-tight tracking-tight md:text-4xl md:tracking-tighter">
      <Link href="/" className="hover:underline">
        {displayTitle}
      </Link>
      .
    </div>
  )
}
