import {defineField, defineType} from 'sanity'
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  localizedSlugSource,
  requiredInPublishedLocales,
} from './locale'

// Shown on the website as "Vida comunitària i acció social" (route /posts/:slug).
export const post = defineType({
  name: 'post',
  type: 'document',
  title: 'Publicació',
  fields: [
    availableLocalesField,
    defineField({
      name: 'title',
      title: 'Títol',
      type: 'localeString',
      validation: (rule) => rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: 'slug',
      title: 'Adreça web (slug)',
      description:
        'Part final de l’adreça de la pàgina, p. ex. /posts/grup-de-dones. Prem «Generate» per crear-la a partir del títol. Evita canviar-la un cop publicada: els enllaços antics deixarien de funcionar.',
      type: 'slug',
      options: {source: localizedSlugSource},
      validation: (rule) => rule.required().error('Genera l’adreça web.'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Resum',
      description: 'Una o dues frases que es mostren a la llista de la pàgina d’inici.',
      type: 'localeString',
      validation: (rule) => rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    imageField({
      name: 'coverImage',
      title: 'Imatge principal',
      required: true,
    }),
    defineField({
      name: 'content',
      title: 'Contingut',
      type: 'localePortableText',
      validation: (rule) => rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: 'date',
      title: 'Data',
      description:
        'Opcional. Si s’omple, es mostra a la pàgina i ordena les publicacions de més nova a més antiga.',
      type: 'datetime',
    }),
    defineField({
      name: 'author',
      title: 'Autor/a',
      description: 'Ara mateix no es mostra al web.',
      type: 'reference',
      to: [{type: 'author'}],
    }),
  ],
  preview: localizedDocumentPreview({withSlug: true}),
})
