import {defineField, defineType} from 'sanity'
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  localizedSlugSource,
  requiredInPublishedLocales,
} from './locale'

// Shown on the website under "Què fem" (route /activitats/:slug).
export const activity = defineType({
  name: 'activity',
  type: 'document',
  title: 'Activitat',
  fields: [
    availableLocalesField,
    defineField({
      name: 'title',
      title: 'Títol',
      type: 'localeString',
      validation: (rule) => rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítol',
      description: 'Opcional. Per exemple, l’edat: «per a infants de 5-10 anys».',
      type: 'localeString',
    }),
    defineField({
      name: 'slug',
      title: 'Adreça web (slug)',
      description:
        'Part final de l’adreça de la pàgina, p. ex. /activitats/classes-de-virtuts. Prem «Generate» per crear-la a partir del títol. Evita canviar-la un cop publicada: els enllaços antics deixarien de funcionar.',
      type: 'slug',
      options: {source: localizedSlugSource},
      validation: (rule) => rule.required().error('Genera l’adreça web.'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Resum',
      description: 'Breu descripció que es mostra a la targeta de la pàgina d’inici.',
      type: 'localePortableText',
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
      description: 'Ara mateix no es mostra al web.',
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
