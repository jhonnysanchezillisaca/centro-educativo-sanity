import {createIfNotExists, defineMigration} from 'sanity/migrate'

// Roadmap step 2: pre-fill "Configuració del web" (siteSettings) as a DRAFT,
// using the home page title, the first sentence of "Qui som", its main image and
// the contact details that were typed in the "Contacte" section. Editors
// review the draft in the Studio and publish it. Re-running is a no-op
// (createIfNotExists), and the published document is never touched.
//
//   npx sanity migrations run siteSettingsFromHome                # dry run
//   npx sanity migrations run siteSettingsFromHome --no-dry-run   # apply

type Block = {_type?: string; children?: Array<{text?: string}>}
type Localized<T> = {ca?: T; es?: T}

type HomePage = {
  _id: string
  title?: Localized<string>
  section1Content?: Localized<Block[]>
  mainImage?: {asset?: {_ref?: string}; hotspot?: unknown; crop?: unknown}
}

// First sentence of the first paragraph: search engines show ~160 characters.
function firstSentence(blocks: Block[] | undefined): string | undefined {
  const block = blocks?.find((item) => item._type === 'block')
  const text = block?.children
    ?.map((child) => child.text ?? '')
    .join('')
    .trim()
  if (!text) return undefined
  const end = text.indexOf('. ')
  return end === -1 ? text : text.slice(0, end + 1)
}

const contacts = [
  {
    _key: 'institut',
    _type: 'contact',
    name: {
      _type: 'localeString',
      ca: 'Institut Bahá’í per a la Capacitació i Desenvolupament Comunitari',
      es: 'Instituto Bahá’í para la Capacitación y Desarrollo Comunitario',
    },
    address: {
      _type: 'localeString',
      ca: 'C/ Reis Catòlics 17, Sabadell',
      es: 'C/ Reyes Católicos 17, Sabadell',
    },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=C%2F%20Reis%20Cat%C3%B2lics%2017%2C%20Sabadell',
    email: 'construimcomunitat.sbd@gmail.com',
    phone: '+34 644 06 87 90',
    whatsapp: true,
    instagramUrl: 'https://www.instagram.com/construintcomunitat.sbd/',
  },
  {
    _key: 'comunitat',
    _type: 'contact',
    name: {
      _type: 'localeString',
      ca: 'Comunitat Bahá’í de Sabadell',
      es: 'Comunidad Bahá’í de Sabadell',
    },
    email: 'ael.sabadell@bahai.es',
    phone: '+34 687 910 844',
    whatsapp: false,
  },
]

export default defineMigration({
  title: 'Create a draft siteSettings document from the home page',
  documentTypes: ['homePage'],
  // Only the published home page, so the draft is created exactly once.
  filter: '!(_id in path("drafts.**"))',
  migrate: {
    document(doc) {
      const home = doc as unknown as HomePage
      const description: Localized<string> = {
        ca: firstSentence(home.section1Content?.ca),
        es: firstSentence(home.section1Content?.es),
      }

      return createIfNotExists({
        _id: 'drafts.siteSettings',
        _type: 'siteSettings',
        siteName: {_type: 'localeString', ...home.title},
        description: {_type: 'localeString', ...description},
        ...(home.mainImage?.asset?._ref
          ? {
              defaultImage: {
                _type: 'image',
                asset: {_type: 'reference', _ref: home.mainImage.asset._ref},
                ...(home.mainImage.hotspot ? {hotspot: home.mainImage.hotspot} : {}),
                ...(home.mainImage.crop ? {crop: home.mainImage.crop} : {}),
              },
            }
          : {}),
        contacts,
      })
    },
  },
})
