import Head from 'next/head'
import ActivityCard from '../../components/activity-card'
import Container from '../../components/container'
import Header from '../../components/header'
import Layout from '../../components/layout'
import PostBody from '../../components/post-body'
import PostHeader from '../../components/post-header'
import SectionSeparator from '../../components/section-separator'
import { activitiesQuery, activitiesSlugsQuery } from '../../lib/queries'
import { getClient, sanityClient } from '../../lib/sanity.server'

export default function Activity({ data, draftMode }) {
  const { activity, moreActivities, pageTitle, notification } = data

  return (
    <Layout
      draftMode={draftMode}
      notification={notification}
      ogImage={activity.coverImage}
    >
      <Container>
        <Header title={pageTitle?.title} />
        <article>
          <Head>
            <title>{activity.title}</title>
          </Head>
          <PostHeader title={activity.title} coverImage={activity.coverImage} />
          <div className="mx-auto max-w-2xl">
            <PostBody content={activity.content} />
          </div>
        </article>
        {moreActivities.length > 0 && (
          <>
            <SectionSeparator />
            <section>
              <h2 className="mb-8 text-5xl font-bold leading-tight tracking-tighter md:text-6xl">
                Més activitats
              </h2>
              <div className="mb-32 grid grid-cols-1 gap-x-6 gap-y-20 md:grid-cols-2 md:gap-x-8 md:gap-y-32">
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

export async function getStaticProps({ params, draftMode = false }) {
  const data = await getClient(draftMode).fetch(activitiesQuery, {
    slug: params.slug,
  })

  if (!data.activity) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: { draftMode, data },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  const paths = await sanityClient.fetch(activitiesSlugsQuery)

  return {
    paths: paths.map((slug) => ({ params: { slug } })),
    fallback: 'blocking',
  }
}
