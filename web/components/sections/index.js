import ActivityGridSection from './activity-grid-section'
import ColumnsSection from './columns-section'
import ContactSection from './contact-section'
import PostGridSection from './post-grid-section'
import QuoteSection from './quote-section'
import TextSection from './text-section'
import TextWithImageSection from './text-with-image-section'

// Sanity `_type` (studio/schemas/sections.ts) -> component. Every component
// receives { section, posts, site }.
const sectionComponents = {
  activityGrid: ActivityGridSection,
  columnsBlock: ColumnsSection,
  contactBlock: ContactSection,
  postGrid: PostGridSection,
  quoteBlock: QuoteSection,
  textBlock: TextSection,
  textWithImage: TextWithImageSection,
}

export default function Sections({ sections, posts, site }) {
  return (
    <div className="space-y-12 md:space-y-16">
      {sections?.map((section) => {
        const Component = sectionComponents[section?._type]
        if (!Component) return null

        return (
          <Component
            key={section._key}
            section={section}
            posts={posts}
            site={site}
          />
        )
      })}
    </div>
  )
}
