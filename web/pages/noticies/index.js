import { useQuery } from '@sanity/react-loader'
import { useRouter } from 'next/router'
import Container from '../../components/container'
import Layout from '../../components/layout'
import MoreStories from '../../components/more-stories'
import PostTitle from '../../components/post-title'
import { getLocale, getUiCopy } from '../../lib/i18n'
import { newsQuery } from '../../lib/queries'
import { loadQuery, loadQueryOptions } from '../../lib/sanity.server'

// /noticies: every news item (Sanity type `post`) in this language, newest
// first.
function NewsContent({ draftMode, initial, locale }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const { data } = useQuery(newsQuery, { locale }, { initial })
  const { posts = [], settings, homeTitle, notification } = data ?? {}

  return (
    <Layout
      description={copy.newsDescription}
      draftMode={draftMode}
      site={{ settings, homeTitle, notification }}
      title={copy.news}
    >
      <Container>
        <PostTitle>{copy.news}</PostTitle>
        {posts.length === 0 && <p className="mb-24">{copy.noNews}</p>}
      </Container>
      <div className="pb-16">
        <MoreStories title={false} posts={posts} />
      </div>
    </Layout>
  )
}

export default function News(props) {
  return <NewsContent key={props.locale} {...props} />
}

export async function getStaticProps({ draftMode = false, locale }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    newsQuery,
    { locale: queryLocale },
    loadQueryOptions({ draftMode }),
  )

  return {
    props: { draftMode, initial, locale: queryLocale },
    revalidate: 60,
  }
}
