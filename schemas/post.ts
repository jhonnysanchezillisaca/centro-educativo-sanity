import {defineField, defineType} from 'sanity'
import {
  availableLocalesField,
  localizedDocumentPreview,
  localizedSlugSource,
} from './locale'

export const post = defineType({
  name: 'post',
  type: 'document',
  title: 'Post',
  fields: [
    availableLocalesField,
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: localizedSlugSource},
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'localePortableText',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'localeString',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'datetime',
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
    }),
  ],
  preview: localizedDocumentPreview({withSlug: true}),
})
