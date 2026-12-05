import { useQuery } from '@sanity/react-loader'
import Container from '../../components/container'
import Layout from '../../components/layout'
import MoreStories from '../../components/more-stories'
import PostBody from '../../components/post-body'
import PostHeader from '../../components/post-header'
import SectionSeparator from '../../components/section-separator'
import { defaultLocale, getLocale } from '../../lib/i18n'
import { postQuery, postSlugsQuery } from '../../lib/queries'
import {
  loadQuery,
  loadQueryOptions,
  sanityClient,
} from '../../lib/sanity.server'

function PostContent({ draftMode, initial, locale, slug }) {
  const { data } = useQuery(postQuery, { locale, slug }, { initial })

  if (!data?.post) return null

  const { post, morePosts, settings, homeTitle, notification } = data

  return (
    <Layout
      availableLocales={post.availableLocales}
      description={post.excerpt}
      draftMode={draftMode}
      ogImage={post.coverImage}
      site={{ settings, homeTitle, notification }}
      title={post.title}
    >
      <Container>
        <article>
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
          />
          <div className="max-w-2xl">
            <PostBody content={post.content} />
          </div>
        </article>
      </Container>
      {morePosts.length > 0 && (
        <>
          <Container>
            <SectionSeparator />
          </Container>
          <MoreStories posts={morePosts} />
        </>
      )}
    </Layout>
  )
}

export default function Post(props) {
  return <PostContent key={`${props.slug}-${props.locale}`} {...props} />
}

export async function getStaticProps({ draftMode = false, locale, params }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    postQuery,
    { locale: queryLocale, slug: params.slug },
    loadQueryOptions({ draftMode }),
  )

  if (!initial.data?.post) {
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
  const posts = await sanityClient.fetch(postSlugsQuery)
  const paths = posts.flatMap(({ availableLocales, slug }) =>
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
