import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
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
  // Manual order: drag and drop in "Activitats" (sanity.config.ts).
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'activity'}),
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
      name: 'ages',
      title: 'Edats',
      description:
        'Text curt que es mostra en gran a «Què fem», p. ex. «5–10 anys», «+15 anys» o «Adults».',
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
      description: 'Breu descripció (una o dues frases) que es mostra a la targeta de la pàgina d’inici.',
      type: 'localeText',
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
