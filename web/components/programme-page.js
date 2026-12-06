import ActivityCard, { activityExcerpt } from './activity-card'
import Container from './container'
import Layout from './layout'
import PostBody from './post-body'
import PostHeader from './post-header'
import SectionSeparator from './section-separator'
import SectionTitle from './sections/section-title'

// Detail page shared by activities (/activitats) and social action items
// (/accio-social): header, rich text, then related cards.
export default function ProgrammePage({
  item,
  more = [],
  moreTitle,
  basePath,
  columns = 'lg:grid-cols-4',
  site,
  draftMode,
}) {
  const description = activityExcerpt(item) || item.subtitle

  return (
    <Layout
      availableLocales={item.availableLocales}
      description={description}
      draftMode={draftMode}
      ogImage={item.coverImage}
      site={site}
      title={item.title}
    >
      <Container>
        <article>
          <PostHeader
            title={item.title}
            subtitle={item.subtitle}
            coverImage={item.coverImage}
          />
          <div className="max-w-2xl">
            <PostBody content={item.content} />
          </div>
        </article>
        {more.length > 0 && (
          <>
            <SectionSeparator />
            <section>
              <SectionTitle>{moreTitle}</SectionTitle>
              <div
                className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${columns}`}
              >
                {more.map((related) => (
                  <ActivityCard
                    key={related._id || related.slug}
                    activity={related}
                    basePath={basePath}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </Container>
    </Layout>
  )
}
