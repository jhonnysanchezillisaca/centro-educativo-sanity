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
  const className = 'underline transition-colors duration-200 hover:text-cyan'

  return (
    <div className="border-b border-accent-7 bg-accent-7 text-white">
      <Container>
        <div className="py-3 text-center">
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
        </div>
      </Container>
    </div>
  )
}
