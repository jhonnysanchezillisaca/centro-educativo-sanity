import { stegaClean } from '@sanity/client/stega'
import { useQuery } from '@sanity/react-loader'
import Image from 'next/image'
import ActivityCard from '../components/activity-card'
import Container from '../components/container'
import Intro from '../components/intro'
import Layout from '../components/layout'
import MoreStories from '../components/more-stories'
import PostBody from '../components/post-body'
import Sections from '../components/sections'
import { getLocale } from '../lib/i18n'
import { homeQuery, indexQuery, layoutQuery } from '../lib/queries'
import { sanityImageLoader, urlForImage } from '../lib/sanity'
import { loadQuery, loadQueryOptions } from '../lib/sanity.server'

// Rendering of the numbered home page fields, used until the document has
// `sections` (roadmap step 3a). Delete together with those fields.
function LegacySections({ home, locale, posts }) {
  const section3Image = home.section3Image
    ? urlForImage(home.section3Image).width(800).height(800).fit('crop').url()
    : null
  const section2Activities = home.section2Activities?.filter((activity) =>
    activity?.availableLocales?.includes(locale),
  )

  return (
    <>
      <div className="mx-auto mb-12 max-w-5xl">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl">
          {home.section1Title}
        </h2>
        <PostBody content={home.section1Content} />

        {section2Activities?.length > 0 && (
          <>
            <h2 className="mb-4 mt-10 text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl">
              {home.section2Title}
            </h2>
            <div className="mb-6 grid grid-cols-1 gap-8 md:mb-12 md:grid-cols-2">
              {section2Activities.map((activity) => (
                <ActivityCard
                  key={activity._id || activity.slug}
                  activity={activity}
                />
              ))}
            </div>
          </>
        )}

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
                alt={stegaClean(home.section3Image.alt || '')}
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
      <MoreStories title={home.moreStoriesTitle} posts={posts} />
    </>
  )
}

function IndexContent({
  draftMode,
  initialHome,
  initialLayout,
  initialPosts,
  locale,
}) {
  const params = { locale }
  const { data: home } = useQuery(homeQuery, params, {
    initial: initialHome,
  })
  const { data: allPosts } = useQuery(indexQuery, params, {
    initial: initialPosts,
  })
  const { data: site } = useQuery(layoutQuery, params, {
    initial: initialLayout,
  })

  if (!home) return null

  return (
    <Layout
      availableLocales={home.availableLocales}
      description={home.subtitle}
      draftMode={draftMode}
      ogImage={home.mainImage}
      showHeader={false}
      site={site}
      title={home.title}
    >
      <Container>
        <Intro
          title={home.title}
          subtitle={home.subtitle}
          mainImage={home.mainImage}
        />
        {home.sections?.length ? (
          <Sections sections={home.sections} posts={allPosts} site={site} />
        ) : (
          <LegacySections home={home} locale={locale} posts={allPosts} />
        )}
      </Container>
    </Layout>
  )
}

export default function Index(props) {
  return <IndexContent key={props.locale} {...props} />
}

export async function getStaticProps({ draftMode = false, locale }) {
  const queryLocale = getLocale(locale)
  const options = loadQueryOptions({ draftMode })
  const [initialPosts, initialHome, initialLayout] = await Promise.all([
    loadQuery(indexQuery, { locale: queryLocale }, options),
    loadQuery(homeQuery, { locale: queryLocale }, options),
    loadQuery(layoutQuery, { locale: queryLocale }, options),
  ])

  if (!initialHome.data) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: {
      draftMode,
      initialHome,
      initialLayout,
      initialPosts,
      locale: queryLocale,
    },
    revalidate: 60,
  }
}
