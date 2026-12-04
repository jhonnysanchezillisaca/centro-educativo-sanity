import {defineArrayMember, defineField, defineType} from 'sanity'
import {availableLocalesField, localizedDocumentPreview} from './locale'

const localizedPortableText = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'localePortableText',
  })

export const homePage = defineType({
  name: 'homePage',
  type: 'document',
  title: 'Home page',
  fields: [
    availableLocalesField,
    defineField({name: 'title', title: 'Title', type: 'localeString'}),
    defineField({name: 'subtitle', title: 'Subtitle', type: 'localeString'}),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'section1Title', title: 'Section 1 title', type: 'localeString'}),
    localizedPortableText('section1Content', 'Section 1 content'),
    defineField({name: 'section2Title', title: 'Section 2 title', type: 'localeString'}),
    defineField({
      name: 'section2Activities',
      title: 'Activities',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'activity'}]})],
    }),
    defineField({name: 'section3Title', title: 'Section 3 title', type: 'localeString'}),
    localizedPortableText('section3Content', 'Section 3 content'),
    defineField({name: 'section3Image', title: 'Section 3 image', type: 'image'}),
    defineField({name: 'section4Title', title: 'Section 4 title', type: 'localeString'}),
    localizedPortableText('section4Content', 'Section 4 content'),
    defineField({name: 'section5Title', title: 'Section 5 title', type: 'localeString'}),
    localizedPortableText('section5Content', 'Section 5 content'),
    defineField({
      name: 'moreStoriesTitle',
      title: 'Title to show in the more stories section',
      type: 'localeString',
    }),
  ],
  preview: localizedDocumentPreview(),
})
