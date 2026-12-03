import {defineArrayMember, defineField, defineType} from 'sanity'

const portableText = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'block'})],
  })

export const homePage = defineType({
  name: 'homePage',
  type: 'document',
  title: 'Home page',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'section1Title', title: 'Section 1 title', type: 'string'}),
    portableText('section1Content', 'Section 1 content'),
    defineField({name: 'section2Title', title: 'Section 2 title', type: 'string'}),
    defineField({
      name: 'section2Activities',
      title: 'Activities',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'activity'}]})],
    }),
    defineField({name: 'section3Title', title: 'Section 3 title', type: 'string'}),
    portableText('section3Content', 'Section 3 content'),
    defineField({name: 'section3Image', title: 'Section 3 image', type: 'image'}),
    defineField({name: 'section4Title', title: 'Section 4 title', type: 'string'}),
    portableText('section4Content', 'Section 4 content'),
    defineField({name: 'section5Title', title: 'Section 5 title', type: 'string'}),
    portableText('section5Content', 'Section 5 content'),
    defineField({
      name: 'moreStoriesTitle',
      title: 'Title to show in the more stories section',
      type: 'string',
    }),
  ],
})
