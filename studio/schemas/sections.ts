import {BlockquoteIcon} from '@sanity/icons/Blockquote'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HeartIcon} from '@sanity/icons/Heart'
import {ImageIcon} from '@sanity/icons/Image'
import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {TextIcon} from '@sanity/icons/Text'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageField, requiredInPublishedLocales} from './locale'

// Page sections ("blocs"). The home page (and, in step 3b, generic pages)
// stores an ordered `sections` array of these objects. The website maps each
// `_type` to a component in web/components/sections/. Adding a block type
// means: schema here + `sectionTypes` + projection in web/lib/queries.js +
// component + entry in web/components/sections/index.js.

const titleField = (description?: string, required = true) =>
  defineField({
    name: 'title',
    title: 'Títol',
    description,
    type: 'localeString',
    validation: (rule) =>
      required ? rule.custom<Record<string, unknown>>(requiredInPublishedLocales) : rule,
  })

const contentField = (name = 'content', title = 'Text') =>
  defineField({
    name,
    title,
    type: 'localePortableText',
    validation: (rule) =>
      rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
  })

const previewWithTitle = (label: string) => ({
  select: {title: 'title.ca', titleEs: 'title.es'},
  prepare: ({title, titleEs}: {title?: string; titleEs?: string}) => ({
    title: title || titleEs || label,
    subtitle: label,
  }),
})

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  icon: TextIcon,
  fields: [titleField(), contentField()],
  preview: previewWithTitle('Text'),
})

export const textWithImage = defineType({
  name: 'textWithImage',
  title: 'Text amb imatge',
  type: 'object',
  icon: ImageIcon,
  fields: [
    titleField(),
    contentField(),
    imageField({name: 'image', title: 'Imatge', required: true}),
    defineField({
      name: 'imagePosition',
      title: 'Posició de la imatge',
      type: 'string',
      options: {
        list: [
          {title: 'A la dreta', value: 'right'},
          {title: 'A l’esquerra', value: 'left'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'right',
    }),
  ],
  preview: {
    select: {title: 'title.ca', media: 'image'},
    prepare: ({title, media}) => ({
      title: title || 'Text amb imatge',
      subtitle: 'Text amb imatge',
      media,
    }),
  },
})

export const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Cita',
  type: 'object',
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: 'quote',
      title: 'Cita',
      description: 'Sense cometes: el web les afegeix.',
      type: 'localeText',
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: 'attribution',
      title: 'Autor/a',
      description: 'Opcional. Per exemple, «Bahá’u’lláh».',
      type: 'string',
    }),
  ],
  preview: {
    select: {quote: 'quote.ca', attribution: 'attribution'},
    prepare: ({quote, attribution}: {quote?: string; attribution?: string}) => ({
      title: quote || 'Cita',
      subtitle: ['Cita', attribution].filter(Boolean).join(' · '),
    }),
  },
})

export const activityGrid = defineType({
  name: 'activityGrid',
  title: 'Activitats',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    titleField(),
    defineField({
      name: 'activities',
      title: 'Activitats',
      description: 'Tria les activitats i arrossega-les per canviar-ne l’ordre.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'activity'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'title.ca', activities: 'activities'},
    prepare: ({title, activities}: {title?: string; activities?: unknown[]}) => ({
      title: title || 'Activitats',
      subtitle: `Activitats · ${activities?.length ?? 0}`,
    }),
  },
})

export const columnsBlock = defineType({
  name: 'columnsBlock',
  title: 'Columnes',
  type: 'object',
  icon: SplitHorizontalIcon,
  fields: [
    titleField('Opcional. Títol a sobre de totes les columnes.', false),
    defineField({
      name: 'columns',
      title: 'Columnes',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'column',
          title: 'Columna',
          type: 'object',
          fields: [titleField(), contentField()],
          preview: previewWithTitle('Columna'),
        }),
      ],
      validation: (rule) => rule.required().min(2).max(3).error('Posa 2 o 3 columnes.'),
    }),
  ],
  preview: {
    select: {first: 'columns.0.title.ca', second: 'columns.1.title.ca'},
    prepare: ({first, second}: {first?: string; second?: string}) => ({
      title: [first, second].filter(Boolean).join(' · ') || 'Columnes',
      subtitle: 'Columnes',
    }),
  },
})

export const calloutBlock = defineType({
  name: 'calloutBlock',
  title: 'Crida a l’acció',
  type: 'object',
  icon: HeartIcon,
  description: 'Requadre destacat amb un botó, p. ex. «Col·labora».',
  fields: [
    titleField(),
    contentField(),
    defineField({
      name: 'linkLabel',
      title: 'Text del botó',
      description: 'Opcional. Per exemple, «Vull col·laborar». Sense text no es mostra el botó.',
      type: 'localeString',
    }),
    defineField({
      name: 'link',
      title: 'Enllaç del botó',
      description:
        'Una adreça (https://…), una pàgina del web (/inspiracio), un correu (mailto:…) o «#contacte» per anar a la secció de contacte.',
      type: 'url',
      validation: (rule) =>
        rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
    }),
  ],
  preview: previewWithTitle('Crida a l’acció'),
})

export const contactBlock = defineType({
  name: 'contactBlock',
  title: 'Contacte',
  type: 'object',
  icon: EnvelopeIcon,
  description: 'Mostra els contactes de «Configuració del web».',
  fields: [
    titleField(),
    defineField({
      name: 'intro',
      title: 'Introducció',
      description: 'Opcional. Per exemple, «Per més informació i conèixer els horaris, contacta’ns».',
      type: 'localePortableText',
    }),
  ],
  preview: previewWithTitle('Contacte'),
})

export const postGrid = defineType({
  name: 'postGrid',
  title: 'Publicacions',
  type: 'object',
  icon: DocumentsIcon,
  description: 'Mostra totes les publicacions (Vida comunitària).',
  fields: [titleField()],
  preview: previewWithTitle('Publicacions'),
})

export const sectionTypes = [
  textBlock,
  textWithImage,
  quoteBlock,
  activityGrid,
  columnsBlock,
  calloutBlock,
  contactBlock,
  postGrid,
]

export const sectionsField = defineField({
  name: 'sections',
  title: 'Seccions',
  description:
    'Blocs de la pàgina, de dalt a baix. Afegeix-ne amb «Add item», arrossega’ls per canviar l’ordre i obre’ls per editar-los.',
  type: 'array',
  of: sectionTypes.map((type) => defineArrayMember({type: type.name})),
})
