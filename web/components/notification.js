import Link from 'next/link'
import { useRouter } from 'next/router'
import { toPlainText } from '@portabletext/toolkit'
import Container from './container'
import { getLocale, getUiCopy } from '../lib/i18n'

function isInternalUrl(url) {
  return url.startsWith('/') && !url.startsWith('//')
}

function isExternalUrl(url) {
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}

export default function Notification({ content, url }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))

  if (!content) return null

  const text = typeof content === 'string' ? content : toPlainText(content)
  if (!text) return null

  const hasUrl = typeof url === 'string' && url.length > 0
  const internal = hasUrl && isInternalUrl(url)
  const external = hasUrl && isExternalUrl(url)
  const className =
    'underline decoration-lime decoration-2 underline-offset-4 hover:text-lime'

  return (
    <div className="bg-teal-deep text-white">
      <Container>
        <p className="py-2 text-center text-[0.95rem]">
          {internal ? (
            <Link href={url} className={className}>
              {text}
            </Link>
          ) : external ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {text}
              <span className="sr-only"> {copy.notificationExternalLink}</span>
            </a>
          ) : (
            text
          )}
        </p>
      </Container>
    </div>
  )
}
