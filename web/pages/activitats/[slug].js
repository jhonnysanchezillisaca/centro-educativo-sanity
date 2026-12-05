import { useQuery } from '@sanity/react-loader'
import { useRouter } from 'next/router'
import ActivityCard, { activityExcerpt } from '../../components/activity-card'
import Container from '../../components/container'
import Layout from '../../components/layout'
import PostBody from '../../components/post-body'
import PostHeader from '../../components/post-header'
import SectionSeparator from '../../components/section-separator'
import SectionTitle from '../../components/sections/section-title'
import { defaultLocale, getLocale, getUiCopy } from '../../lib/i18n'
import { activitiesQuery, activitiesSlugsQuery } from '../../lib/queries'
import {
  loadQuery,
  loadQueryOptions,
  sanityClient,
} from '../../lib/sanity.server'

function ActivityContent({ draftMode, initial, locale, slug }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const { data } = useQuery(activitiesQuery, { locale, slug }, { initial })

  if (!data?.activity) return null

  const { activity, moreActivities, settings, homeTitle, notification } = data
  const description = activityExcerpt(activity) || activity.subtitle

  return (
    <Layout
      availableLocales={activity.availableLocales}
      description={description}
      draftMode={draftMode}
      ogImage={activity.coverImage}
      site={{ settings, homeTitle, notification }}
      title={activity.title}
    >
      <Container>
        <article>
          <PostHeader
            title={activity.title}
            subtitle={activity.subtitle}
            coverImage={activity.coverImage}
          />
          <div className="max-w-2xl">
            <PostBody content={activity.content} />
          </div>
        </article>
        {moreActivities.length > 0 && (
          <>
            <SectionSeparator />
            <section>
              <SectionTitle>{copy.moreActivities}</SectionTitle>
              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {moreActivities.map((relatedActivity) => (
                  <ActivityCard
                    key={relatedActivity._id || relatedActivity.slug}
                    activity={relatedActivity}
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

export default function Activity(props) {
  return <ActivityContent key={`${props.slug}-${props.locale}`} {...props} />
}

export async function getStaticProps({ draftMode = false, locale, params }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    activitiesQuery,
    { locale: queryLocale, slug: params.slug },
    loadQueryOptions({ draftMode }),
  )

  if (!initial.data?.activity) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: {
      draftMode,
      initial,
      locale: queryLocale,
      slug: params.slug,
    },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  const activities = await sanityClient.fetch(activitiesSlugsQuery)
  const paths = activities.flatMap(({ availableLocales, slug }) =>
    (availableLocales?.length ? availableLocales : [defaultLocale]).map(
      (locale) => ({
        params: { slug },
        ...(locale === defaultLocale ? {} : { locale }),
      }),
    ),
  )

  return {
    paths,
    fallback: 'blocking',
  }
}
