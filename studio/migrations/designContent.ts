import {at, defineMigration, set} from 'sanity/migrate'

// Roadmap step 4 (design A with elements of B): content needed by the new
// design.
//
// 1. activity.ages for the four existing programmes (shown large in "Què fem").
// 2. homePage.sections: the "Col·labora | Contacte" columns block becomes a
//    `calloutBlock` (Col·labora, button to #contacte) followed by a
//    `contactBlock` (key `contacte`, intro = first paragraph of the old
//    Contacte column; the contact details now come from siteSettings).
//
// Idempotent: activities that have `ages` and home pages without that columns
// block are skipped.
//
//   npx sanity migrations run designContent                # dry run
//   npx sanity migrations run designContent --no-dry-run   # apply

const agesById: Record<string, {ca: string; es: string}> = {
  'e2b594d0-d6cb-4bd0-b5c9-3c8d33aaed22': {ca: '5–10 anys', es: '5–10 años'},
  '400a797a-afde-49ea-be35-150753508020': {ca: '11–15 anys', es: '11–15 años'},
  '11724fac-b57b-4c0e-8080-d6b9936d2e1f': {ca: '+15 anys', es: '+15 años'},
  'e32dac32-6bf6-445f-a46b-3a102533c4fe': {ca: 'Adults', es: 'Adultos'},
}

type Block = {_key: string; _type: string; style?: string; listItem?: string}
type LocaleBlocks = {_type?: string; ca?: Block[]; es?: Block[]}
type Column = {_key: string; title?: Record<string, string>; content?: LocaleBlocks}
type Section = {_key: string; _type: string; columns?: Column[]}

const firstParagraph = (content?: LocaleBlocks): LocaleBlocks => ({
  _type: 'localePortableText',
  ...(content?.ca ? {ca: content.ca.filter((b) => b._type === 'block' && !b.listItem).slice(0, 1)} : {}),
  ...(content?.es ? {es: content.es.filter((b) => b._type === 'block' && !b.listItem).slice(0, 1)} : {}),
})

export default defineMigration({
  title: 'Content for the new design: activity ages, callout and contact blocks',
  documentTypes: ['activity', 'homePage'],
  migrate: {
    document(doc) {
      if (doc._type === 'activity') {
        const ages = agesById[doc._id.replace(/^drafts\./, '')]
        if (!ages || doc.ages) return []
        return at('ages', set({_type: 'localeString', ...ages}))
      }

      const sections = (doc.sections as Section[] | undefined) ?? []
      const index = sections.findIndex((s) => s._key === 'collabora-i-contacte')
      if (index === -1) return []

      const [collabora, contacte] = sections[index].columns ?? []
      const replacement = [
        {
          _key: 'collabora',
          _type: 'calloutBlock',
          title: collabora?.title,
          content: collabora?.content,
          linkLabel: {_type: 'localeString', ca: 'Vull col·laborar', es: 'Quiero colaborar'},
          link: '#contacte',
        },
        {
          _key: 'contacte',
          _type: 'contactBlock',
          title: contacte?.title,
          intro: firstParagraph(contacte?.content),
        },
      ]

      return at('sections', set([...sections.slice(0, index), ...replacement, ...sections.slice(index + 1)]))
    },
  },
})
