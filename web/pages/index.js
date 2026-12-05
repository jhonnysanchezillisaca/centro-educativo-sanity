import { useQuery } from '@sanity/react-loader'
import Container from '../components/container'
import Intro from '../components/intro'
import Layout from '../components/layout'
import Sections from '../components/sections'
import { getLocale } from '../lib/i18n'
import { homeQuery, indexQuery, layoutQuery } from '../lib/queries'
import { loadQuery, loadQueryOptions } from '../lib/sanity.server'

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
        <Sections sections={home.sections} posts={allPosts} site={site} />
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
