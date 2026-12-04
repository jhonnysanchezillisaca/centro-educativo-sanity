import { useRouter } from 'next/router'
import PostPreview from './post-preview'
import { getLocale, getUiCopy } from '../lib/i18n'

export default function MoreStories({ title, posts = [] }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))

  if (posts.length === 0) return null

  return (
    <section>
      <h2 className="mb-8 text-5xl font-bold leading-tight tracking-tighter md:text-6xl">
        {title || copy.morePosts}
      </h2>
      <div className="mb-32 grid grid-cols-1 gap-x-6 gap-y-20 md:grid-cols-2 md:gap-x-8 md:gap-y-32">
        {posts.map((post) => (
          <PostPreview
            key={post._id || post.slug}
            title={post.title}
            coverImage={post.coverImage}
            slug={post.slug}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  )
}
