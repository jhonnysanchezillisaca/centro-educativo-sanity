export const homePageSchema = {
  name: 'homePage',
  type: 'document',
  title: 'Home page',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      }
    },
    {
      name: 'section1Title',
      title: 'Section 1 title',
      type: 'string',
    },
    {
      name: 'section1Content',
      title: 'Section 1 content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section2Title',
      title: 'Section 2 title',
      type: 'string',
    },
    {
      name: 'section2Activities',
      title: 'Activities',
      type: 'array',
      of: [{
        type: 'reference',
        to: [{ type: 'activity' }],
      }],
    },
    {
      name: 'section3Title',
      title: 'Section 3 title',
      type: 'string',
    },
    {
      name: 'section3Content',
      title: 'Section 3 content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section3Image',
      title: 'Section 3 image',
      type: 'image',
    },
    {
      name: 'section4Title',
      title: 'Section 4 title',
      type: 'string',
    },
    {
      name: 'section4Content',
      title: 'Section 4 content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section5Title',
      title: 'Section 5 title',
      type: 'string',
    },
    {
      name: 'section5Content',
      title: 'Section 5 content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'moreStoriesTitle',
      title: 'Title to show in the more stories section',
      type: 'string',
    },
  ]
}