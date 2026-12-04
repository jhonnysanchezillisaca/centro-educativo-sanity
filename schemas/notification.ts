import {defineField, defineType} from 'sanity'
import {availableLocalesField, localizedNotificationPreview} from './locale'

export const notification = defineType({
  name: 'notification',
  type: 'document',
  title: 'Notification',
  fields: [
    availableLocalesField,
    defineField({
      name: 'content',
      title: 'Content',
      type: 'localeString',
    }),
    defineField({
      name: 'url',
      title: 'Url',
      type: 'url',
    }),
  ],
  preview: localizedNotificationPreview(),
})
