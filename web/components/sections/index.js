import ActivityGridSection from './activity-grid-section'
import CalloutSection from './callout-section'
import ColumnsSection from './columns-section'
import ContactSection from './contact-section'
import PostGridSection from './post-grid-section'
import QuoteSection from './quote-section'
import SocialActionGridSection from './social-action-grid-section'
import TextSection from './text-section'
import TextWithImageSection from './text-with-image-section'

// Sanity `_type` (studio/schemas/sections.ts) -> component. Every component
// receives { section, posts, site }, renders its own full-width wrapper and
// uses the section `_key` as its anchor id (e.g. #contacte).
const sectionComponents = {
  activityGrid: ActivityGridSection,
  calloutBlock: CalloutSection,
  columnsBlock: ColumnsSection,
  contactBlock: ContactSection,
  postGrid: PostGridSection,
  quoteBlock: QuoteSection,
  socialActionGrid: SocialActionGridSection,
  textBlock: TextSection,
  textWithImage: TextWithImageSection,
}

export default function Sections({ sections, posts, site }) {
  return sections?.map((section) => {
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
  })
}
