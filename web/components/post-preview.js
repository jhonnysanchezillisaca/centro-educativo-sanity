import Link from 'next/link'
import CoverImage from './cover-image'

export default function PostPreview({
  title,
  coverImage,
  excerpt,
  slug,
  large = false,
}) {
  if (!slug || !title) return null

  return (
    <Link href={`/posts/${slug}`} className="group block no-underline">
      <CoverImage
        title={title}
        image={coverImage}
        alt=""
        aspect="4/3"
        sizes={
          large
            ? '(min-width: 768px) 66vw, 100vw'
            : '(min-width: 768px) 33vw, 100vw'
        }
      />
      <h3
        className={`mt-4 mb-1.5 font-serif leading-snug font-semibold decoration-lime decoration-2 underline-offset-4 group-hover:text-teal group-hover:underline ${large ? 'text-2xl md:text-3xl' : 'text-xl'}`}
      >
        {title}
      </h3>
      {excerpt && <p className="text-base leading-relaxed">{excerpt}</p>}
    </Link>
  )
}
