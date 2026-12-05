import CoverImage from './cover-image'
import Date from './date'
import PostTitle from './post-title'

export default function PostHeader({ title, coverImage, date }) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="mb-8 sm:mx-0 md:mb-16">
        <CoverImage title={title} image={coverImage} preload fit="contain" />
      </div>
      {date && (
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 text-lg">
            <Date dateString={date} />
          </div>
        </div>
      )}
    </>
  )
}
