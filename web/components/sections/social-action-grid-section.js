import { useRouter } from 'next/router'
import ActivityCard from '../activity-card'
import Container from '../container'
import PostBody from '../post-body'
import SectionTitle from './section-title'
import { getLocale } from '../../lib/i18n'

// "Acció social i vida comunitària": title and intro side by side, then the
// chosen items as image cards (3 per row on desktop). Follows the lime
// "Activitats educatives" band, so it stays on white.
export default function SocialActionGridSection({ section }) {
  const locale = getLocale(useRouter().locale)
  const items = section.items?.filter((item) =>
    item?.availableLocales?.includes(locale),
  )

  if (!items?.length) return null

  return (
    <section id={section._key} className="py-16 md:py-24">
      <Container>
        <div className="mb-12 grid gap-x-16 gap-y-2 lg:grid-cols-[1fr_1.4fr]">
          <SectionTitle className="lg:mb-0">{section.title}</SectionTitle>
          {section.intro?.length > 0 && <PostBody content={section.intro} />}
        </div>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item._id || item.slug}>
              <ActivityCard activity={item} basePath="/accio-social" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
