import { useQuery } from '@sanity/react-loader'
import Container from '../components/container'
import Layout from '../components/layout'
import PostTitle from '../components/post-title'
import Sections from '../components/sections'
import { defaultLocale, getLocale } from '../lib/i18n'
import { pageQuery, pageSlugsQuery } from '../lib/queries'
import { loadQuery, loadQueryOptions, sanityClient } from '../lib/sanity.server'

// Generic pages built from sections (Sanity type `page`), at /<slug> and
// /es/<slug>. Fixed routes (posts, activitats, sitemap.xml, …) take
// precedence; the Studio refuses those slugs.

function PageContent({ draftMode, initial, locale, slug }) {
  const { data } = useQuery(pageQuery, { locale, slug }, { initial })

  if (!data?.page) return null

  const { page, settings, homeTitle, notification } = data

  return (
    <Layout
      availableLocales={page.availableLocales}
      description={page.description}
      draftMode={draftMode}
      site={{ settings, homeTitle, notification }}
      title={page.title}
    >
      <Container>
        <article className="mb-16">
          <PostTitle>{page.title}</PostTitle>
          <Sections
            sections={page.sections}
            posts={page.posts}
            site={{ settings }}
          />
        </article>
      </Container>
    </Layout>
  )
}

export default function Page(props) {
  return <PageContent key={`${props.slug}-${props.locale}`} {...props} />
}

export async function getStaticProps({ draftMode = false, locale, params }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    pageQuery,
    { locale: queryLocale, slug: params.slug },
    loadQueryOptions({ draftMode }),
  )

  if (!initial.data?.page) {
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
  const pages = await sanityClient.fetch(pageSlugsQuery)
  const paths = pages.flatMap(({ availableLocales, slug }) =>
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
