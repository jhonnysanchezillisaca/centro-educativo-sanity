import Head from 'next/head'
import Image from 'next/image'
import ActivityCard from '../components/activity-card'
import Container from '../components/container'
import Intro from '../components/intro'
import Layout from '../components/layout'
import MoreStories from '../components/more-stories'
import PostBody from '../components/post-body'
import { homeQuery, indexQuery, notificationQuery } from '../lib/queries'
import { sanityImageLoader, urlForImage } from '../lib/sanity'
import { getClient } from '../lib/sanity.server'

export default function Index({ allPosts, draftMode, home, notification }) {
  const section3Image = home.section3Image
    ? urlForImage(home.section3Image).width(800).height(800).fit('crop').url()
    : null

  return (
    <Layout
      draftMode={draftMode}
      notification={notification}
      ogImage={home.mainImage}
    >
      <Head>
        <title>{home.title}</title>
      </Head>
      <Container>
        <Intro
          title={home.title}
          subtitle={home.subtitle}
          mainImage={home.mainImage}
        />
        <div className="mx-auto mb-12 max-w-5xl">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl">
            {home.section1Title}
          </h2>
          <PostBody content={home.section1Content} />

          <h2 className="mb-4 mt-10 text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl">
            {home.section2Title}
          </h2>
          <div className="mb-6 grid grid-cols-1 gap-8 md:mb-12 md:grid-cols-2">
            {home.section2Activities?.filter(Boolean).map((activity) => (
              <ActivityCard
                key={activity._id || activity.slug}
                activity={activity}
              />
            ))}
          </div>

          <h2 className="mt-10 text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl">
            {home.section3Title}
          </h2>
          <div className="mb-6 grid grid-cols-1 md:mb-12 md:grid-cols-2 md:px-3">
            <PostBody content={home.section3Content} />
            {section3Image && (
              <div className="mx-auto row-start-1 mt-6 md:row-start-auto md:mt-0">
                <Image
                  key={section3Image}
                  loader={sanityImageLoader}
                  width={400}
                  height={400}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  placeholder={
                    home.section3Image.asset?.metadata?.lqip ? 'blur' : 'empty'
                  }
                  blurDataURL={home.section3Image.asset?.metadata?.lqip}
                  className="inline-block h-auto w-full bg-gray-100"
                  src={section3Image}
                  alt={home.section3Image.alt || ''}
                />
              </div>
            )}
          </div>

          <div className="mt-0 grid grid-cols-1 gap-6 md:grid-cols-2 md:px-3">
            <div className="flex flex-col items-center">
              <h2 className="mb-4 text-4xl font-semibold leading-tight tracking-tight underline">
                {home.section4Title}
              </h2>
              <PostBody content={home.section4Content} />
            </div>
            <div className="flex flex-col items-center">
              <h2 className="mb-4 text-4xl font-semibold leading-tight tracking-tight underline">
                {home.section5Title}
              </h2>
              <PostBody content={home.section5Content} />
            </div>
          </div>
        </div>
        <MoreStories title={home.moreStoriesTitle} posts={allPosts} />
      </Container>
    </Layout>
  )
}

export async function getStaticProps({ draftMode = false }) {
  const client = getClient(draftMode)
  const [posts, home, notification] = await Promise.all([
    client.fetch(indexQuery),
    client.fetch(homeQuery),
    client.fetch(notificationQuery),
  ])

  if (!home) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: {
      allPosts: posts,
      draftMode,
      home,
      notification,
    },
    revalidate: 60,
  }
}
