import MoreStories from '../more-stories'

// Lists every post available in the current locale (loaded by the page).
export default function PostGridSection({ section, posts }) {
  return <MoreStories title={section.title} posts={posts} />
}
