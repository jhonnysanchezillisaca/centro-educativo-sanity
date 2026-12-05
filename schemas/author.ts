import {defineField, defineType} from 'sanity'

// Currently not rendered by the website; see docs/roadmap.md in the frontend repo.
export const author = defineType({
  name: 'author',
  type: 'document',
  title: 'Autor/a',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'picture',
      title: 'Foto',
      type: 'image',
    }),
  ],
})
