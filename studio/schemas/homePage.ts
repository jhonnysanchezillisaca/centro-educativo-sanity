import {defineArrayMember, defineField, defineType} from 'sanity'
import {sectionsField} from './sections'
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  requiredInPublishedLocales,
} from './locale'

// Legacy numbered fields (section1…section5, moreStoriesTitle). The
// `homeSections` migration copies them into `sections`; once a document has
// sections they are hidden, and roadmap step 3a removes them after checking.
type HomeDocument = {sections?: unknown[]} | undefined
const hasSections = ({document}: {document?: unknown}) =>
  Boolean((document as HomeDocument)?.sections?.length)

const section = (name: string, title: string, description: string) => ({
  name,
  title,
  description,
  options: {collapsible: true, collapsed: true},
  hidden: hasSections,
})

const localizedText = (name: string, title: string, fieldset: string) =>
  defineField({name, title, type: 'localePortableText', fieldset, hidden: hasSections})

const localizedTitle = (name: string, title: string, fieldset: string) =>
  defineField({name, title, type: 'localeString', fieldset, hidden: hasSections})

export const homePage = defineType({
  name: 'homePage',
  type: 'document',
  title: 'Pàgina d’inici',
  fieldsets: [
    {name: 'hero', title: 'Capçalera', options: {collapsible: true}},
    section('section1', 'Secció 1 · Text', 'Primera secció després de la imatge (ara «Qui som»).'),
    section('section2', 'Secció 2 · Activitats', 'Targetes d’activitats (ara «Què fem»).'),
    section(
      'section3',
      'Secció 3 · Text amb imatge',
      'Text amb una imatge al costat (ara «Missió i visió»).',
    ),
    section('section4', 'Secció 4 · Columna esquerra', 'Ara «Col·labora».'),
    section('section5', 'Secció 5 · Columna dreta', 'Ara «Contacte».'),
    section(
      'posts',
      'Llista de publicacions',
      'Totes les publicacions, al final de la pàgina (ara «Vida comunitària i acció social»).',
    ),
  ],
  fields: [
    availableLocalesField,
    defineField({
      name: 'title',
      title: 'Títol del web',
      description: 'Es mostra a dalt de tot i a la pestanya del navegador.',
      type: 'localeString',
      fieldset: 'hero',
      validation: (rule) => rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítol',
      description: 'També s’utilitza com a descripció per a Google i les xarxes socials.',
      type: 'localeString',
      fieldset: 'hero',
    }),
    {
      ...imageField({name: 'mainImage', title: 'Imatge principal'}),
      fieldset: 'hero',
    },
    sectionsField,
    localizedTitle('section1Title', 'Títol', 'section1'),
    localizedText('section1Content', 'Text', 'section1'),
    localizedTitle('section2Title', 'Títol', 'section2'),
    defineField({
      name: 'section2Activities',
      title: 'Activitats',
      description: 'Tria les activitats i arrossega-les per canviar-ne l’ordre.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'activity'}]})],
      fieldset: 'section2',
      hidden: hasSections,
    }),
    localizedTitle('section3Title', 'Títol', 'section3'),
    localizedText('section3Content', 'Text', 'section3'),
    {
      ...imageField({name: 'section3Image', title: 'Imatge'}),
      fieldset: 'section3',
      hidden: hasSections,
    },
    localizedTitle('section4Title', 'Títol', 'section4'),
    localizedText('section4Content', 'Text', 'section4'),
    localizedTitle('section5Title', 'Títol', 'section5'),
    localizedText('section5Content', 'Text', 'section5'),
    localizedTitle('moreStoriesTitle', 'Títol', 'posts'),
  ],
  preview: localizedDocumentPreview(),
})
