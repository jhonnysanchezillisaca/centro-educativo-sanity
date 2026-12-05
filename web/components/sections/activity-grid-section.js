import { useRouter } from 'next/router'
import ActivityCard from '../activity-card'
import Container from '../container'
import SectionTitle from './section-title'
import { getLocale } from '../../lib/i18n'

// "Què fem": the programmes as an age path on a pale lime band. Each step has
// its own line segment and dot in the logo colours (cycling), so the path
// works for any number of activities.
const stepColors = ['bg-teal-logo', 'bg-lime', 'bg-gold', 'bg-teal-deep']

// "5–10 anys" -> large "5–10" + small "anys"; "Adults" stays large.
function Ages({ value }) {
  const match = value?.match(/^([+\d–-]+)\s+(.+)$/)

  return (
    <p className="mb-4 font-serif text-teal">
      {match ? (
        <>
          <span className="mr-1.5 text-[2.4rem] leading-none font-bold">
            {match[1]}
          </span>
          {match[2]}
        </>
      ) : (
        <span className="text-[2.4rem] leading-none font-bold">{value}</span>
      )}
    </p>
  )
}

export default function ActivityGridSection({ section }) {
  const locale = getLocale(useRouter().locale)
  const activities = section.activities?.filter((activity) =>
    activity?.availableLocales?.includes(locale),
  )

  if (!activities?.length) return null

  return (
    <section id={section._key} className="bg-lime-tint py-16 md:py-24">
      <Container>
        <SectionTitle>{section.title}</SectionTitle>
        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity, index) => {
            const color = stepColors[index % stepColors.length]
            const last = index === activities.length - 1

            return (
              <li
                key={activity._id || activity.slug}
                className="relative pt-16"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[1.15rem] left-0 hidden h-1 lg:block ${color} ${last ? 'right-0' : '-right-8'}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 size-10 rounded-full border-[5px] border-lime-tint ${color}`}
                />
                {activity.ages && <Ages value={activity.ages} />}
                <ActivityCard activity={activity} />
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
