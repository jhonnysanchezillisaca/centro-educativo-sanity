import {defineField, defineType} from 'sanity'

export const notification = defineType({
  name: 'notification',
  type: 'document',
  title: 'Notification',
  fields: [
    defineField({
      name: 'content',
      title: 'Content',
      type: 'string',
    }),
    defineField({
      name: 'url',
      title: 'Url',
      type: 'url',
    }),
  ],
})
