import Link from 'next/link'
import { useRouter } from 'next/router'
import { toPlainText } from '@portabletext/toolkit'
import CoverImage from './cover-image'
import { getLocale, getUiCopy } from '../lib/i18n'

export default function ActivityCard({ activity }) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const copy = getUiCopy(locale)

  if (
    !activity?.slug ||
    !activity?.title ||
    !activity?.availableLocales?.includes(locale)
  ) {
    return null
  }

  const excerpt =
    typeof activity.excerpt === 'string'
      ? activity.excerpt
      : activity.excerpt
        ? toPlainText(activity.excerpt)
        : ''

  return (
    <Link
      href={`/activitats/${activity.slug}`}
      className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      <article className="flex h-full flex-col justify-between py-4">
        <div className="mb-4">
          <h3 className="mb-4 text-3xl font-semibold group-hover:underline group-focus-visible:underline">
            {activity.title}
          </h3>
          {activity.subtitle && (
            <p className="mb-6 text-lg font-semibold leading-tight text-gray-800">
              {activity.subtitle}
            </p>
          )}
          <CoverImage
            title={activity.title}
            image={activity.coverImage}
            alt=""
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        {excerpt && <p className="mb-4 text-lg leading-relaxed">{excerpt}</p>}
        <span className="mt-4 inline-flex w-full justify-center rounded bg-gray-300 px-4 py-2 text-lg font-bold text-gray-800 transition-colors group-hover:bg-gray-400 group-focus-visible:bg-gray-400">
          {copy.learnMore}
        </span>
      </article>
    </Link>
  )
}
