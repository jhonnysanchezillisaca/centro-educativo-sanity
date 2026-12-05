import { useRouter } from 'next/router'
import ActivityCard from '../activity-card'
import SectionTitle from './section-title'
import { getLocale } from '../../lib/i18n'

export default function ActivityGridSection({ section }) {
  const locale = getLocale(useRouter().locale)
  const activities = section.activities?.filter((activity) =>
    activity?.availableLocales?.includes(locale),
  )

  if (!activities?.length) return null

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {activities.map((activity) => (
          <ActivityCard
            key={activity._id || activity.slug}
            activity={activity}
          />
        ))}
      </div>
    </section>
  )
}
