import { useRouter } from 'next/router'
import Container from './container'
import PostPreview from './post-preview'
import SectionTitle from './sections/section-title'
import { getLocale, getUiCopy } from '../lib/i18n'

// Grid of post previews. `featured`: editorial layout where the first post is
// large (used on the home page when there are at least 4 posts). `title`:
// false hides the heading (the page already has one), empty uses the default.
export default function MoreStories({
  title,
  posts = [],
  featured = false,
  footer,
}) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))

  if (!posts?.length) return null

  const feature = featured && posts.length >= 4

  return (
    <section className="pb-8">
      <Container>
        {title !== false && (
          <SectionTitle>{title || copy.morePosts}</SectionTitle>
        )}
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {posts.map((post, index) => {
            const large = feature && index === 0

            return (
              <li
                key={post._id || post.slug}
                className={large ? 'md:col-span-2 md:row-span-2' : undefined}
              >
                <PostPreview
                  title={post.title}
                  coverImage={post.coverImage}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  date={post.date}
                  large={large}
                />
              </li>
            )
          })}
        </ul>
        {footer}
      </Container>
    </section>
  )
}
