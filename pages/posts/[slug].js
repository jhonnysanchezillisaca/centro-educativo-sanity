import Head from 'next/head'
import Container from '../../components/container'
import Header from '../../components/header'
import Layout from '../../components/layout'
import MoreStories from '../../components/more-stories'
import PostBody from '../../components/post-body'
import PostHeader from '../../components/post-header'
import SectionSeparator from '../../components/section-separator'
import { postQuery, postSlugsQuery } from '../../lib/queries'
import { getClient, sanityClient } from '../../lib/sanity.server'

export default function Post({ data, draftMode }) {
  const { post, morePosts, pageTitle, notification } = data

  return (
    <Layout
      draftMode={draftMode}
      notification={notification}
      ogImage={post.coverImage}
    >
      <Container>
        <Header title={pageTitle?.title} />
        <article>
          <Head>
            <title>{post.title}</title>
            {post.excerpt && <meta name="description" content={post.excerpt} />}
          </Head>
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
          />
          <div className="mx-auto max-w-2xl">
            <PostBody content={post.content} />
          </div>
        </article>
        {morePosts.length > 0 && (
          <>
            <SectionSeparator />
            <MoreStories posts={morePosts} />
          </>
        )}
      </Container>
    </Layout>
  )
}

export async function getStaticProps({ params, draftMode = false }) {
  const data = await getClient(draftMode).fetch(postQuery, {
    slug: params.slug,
  })

  if (!data.post) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: { draftMode, data },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  const paths = await sanityClient.fetch(postSlugsQuery)

  return {
    paths: paths.map((slug) => ({ params: { slug } })),
    fallback: 'blocking',
  }
}
