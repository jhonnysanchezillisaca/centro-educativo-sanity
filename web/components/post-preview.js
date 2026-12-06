import Link from 'next/link'
import CoverImage from './cover-image'
import FormattedDate from './date'

export default function PostPreview({
  title,
  coverImage,
  excerpt,
  slug,
  date,
  large = false,
}) {
  if (!slug || !title) return null

  return (
    <Link href={`/noticies/${slug}`} className="group block no-underline">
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
      {date && (
        <p className="mt-4 text-base font-semibold text-teal">
          <FormattedDate dateString={date} />
        </p>
      )}
      <h3
        className={`${date ? 'mt-1' : 'mt-4'} mb-1.5 font-serif leading-snug font-semibold decoration-lime decoration-2 underline-offset-4 group-hover:text-teal group-hover:underline ${large ? 'text-2xl md:text-3xl' : 'text-xl'}`}
      >
        {title}
      </h3>
      {excerpt && <p className="text-lg leading-relaxed">{excerpt}</p>}
    </Link>
  )
}
