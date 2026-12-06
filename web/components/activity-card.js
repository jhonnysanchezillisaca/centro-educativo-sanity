import Link from 'next/link'
import { useRouter } from 'next/router'
import { toPlainText } from '@portabletext/toolkit'
import CoverImage from './cover-image'
import { getLocale } from '../lib/i18n'

export function activityExcerpt(activity) {
  if (typeof activity?.excerpt === 'string') return activity.excerpt
  return activity?.excerpt ? toPlainText(activity.excerpt) : ''
}

// Whole card is one link: image, title and excerpt. Used for activities
// (/activitats) and social action items (basePath "/accio-social").
export default function ActivityCard({
  activity,
  basePath = '/activitats',
  headingLevel = 3,
}) {
  const locale = getLocale(useRouter().locale)

  if (
    !activity?.slug ||
    !activity?.title ||
    !activity?.availableLocales?.includes(locale)
  ) {
    return null
  }

  const Heading = `h${headingLevel}`
  const excerpt = activityExcerpt(activity)

  return (
    <Link
      href={`${basePath}/${activity.slug}`}
      className="group block no-underline"
    >
      <CoverImage
        title={activity.title}
        image={activity.coverImage}
        alt=""
        aspect="7/5"
        sizes="(min-width: 768px) 25vw, 50vw"
      />
      <Heading className="mt-4 mb-2 font-serif text-[1.375rem] leading-snug font-semibold decoration-lime decoration-2 underline-offset-4 group-hover:text-teal group-hover:underline">
        {activity.title}
      </Heading>
      {excerpt && <p className="text-lg leading-relaxed">{excerpt}</p>}
    </Link>
  )
}
