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
      name: 'section2Content1Activity',
      title: 'Activity 1',
      type: 'reference',
      to: [{ type: 'activity' }],
    },
    {
      name: 'section2Content1',
      title: 'Section 2 content 1',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section2Image1',
      title: 'Section 2 image 1',
      type: 'image',
    },
    {
      name: 'section2Content2Activity',
      title: 'Activity 2',
      type: 'reference',
      to: [{ type: 'activity' }],
    },
    {
      name: 'section2Content2',
      title: 'Section 2 content 2',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section2Image2',
      title: 'Section 2 image 2',
      type: 'image',
    },
    {
      name: 'section2Content3Activity',
      title: 'Activity 3',
      type: 'reference',
      to: [{ type: 'activity' }],
    },
    {
      name: 'section2Content3',
      title: 'Section 2 content 3',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section2Image3',
      title: 'Section 2 image 3',
      type: 'image',
    },
    {
      name: 'section2Content4Activity',
      title: 'Activity 4',
      type: 'reference',
      to: [{ type: 'activity' }],
    },
    {
      name: 'section2Content4',
      title: 'Section 2 content 4',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'section2Image4',
      title: 'Section 2 image 4',
      type: 'image',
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