import Link from 'next/link'
import CoverImage from './cover-image'

export default function PostPreview({ title, coverImage, excerpt, slug }) {
  if (!slug || !title) return null

  return (
    <Link
      href={`/posts/${slug}`}
      aria-label={`Llegeix ${title}`}
      className="group my-4 block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      <article>
        <div className="mb-5">
          <CoverImage
            title={title}
            image={coverImage}
            alt=""
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <h3 className="mb-3 text-3xl leading-snug group-hover:underline group-focus-visible:underline">
          {title}
        </h3>
        {excerpt && <p className="mb-4 text-lg leading-relaxed">{excerpt}</p>}
      </article>
    </Link>
  )
}
