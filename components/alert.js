import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSyncExternalStore } from 'react'
import Container from './container'
import { getLocale, getUiCopy, localizedPath } from '../lib/i18n'

const subscribe = () => () => {}
const getClientSnapshot = () => window.top === window
const getServerSnapshot = () => false

export default function Alert({ draftMode }) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)
  const showExitLink = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  )
  const returnPath = localizedPath(locale, router.asPath || '/')

  if (!draftMode) return null

  return (
    <div className="border-b border-accent-7 bg-accent-7 text-white">
      <Container>
        <div className="py-2 text-center text-sm">
          {copy.previewMessage}{' '}
          {showExitLink && (
            <>
              <Link
                href={`/api/draft-mode/disable?redirect=${encodeURIComponent(returnPath)}`}
                prefetch={false}
                className="underline transition-colors duration-200 hover:text-cyan"
              >
                {copy.previewLink}
              </Link>{' '}
              {copy.previewExit}
            </>
          )}
        </div>
      </Container>
    </div>
  )
}
