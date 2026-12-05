import MoreStories from '../more-stories'

// Lists every post available in the current locale (loaded by the page).
export default function PostGridSection({ section, posts }) {
  return (
    <div id={section._key} className="border-t border-line pt-16 md:pt-24">
      <MoreStories title={section.title} posts={posts} featured />
    </div>
  )
}
