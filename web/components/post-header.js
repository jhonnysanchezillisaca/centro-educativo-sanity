import CoverImage from './cover-image'
import Date from './date'
import PostTitle from './post-title'

export default function PostHeader({ title, subtitle, coverImage, date }) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      {(subtitle || date) && (
        <p className="-mt-6 mb-10 text-lg font-semibold text-teal">
          {subtitle}
          {date && <Date dateString={date} />}
        </p>
      )}
      <div className="mb-12 md:mb-16">
        <CoverImage title={title} image={coverImage} preload fit="contain" />
      </div>
    </>
  )
}
