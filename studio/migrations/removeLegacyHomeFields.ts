import {at, defineMigration, unset} from 'sanity/migrate'

// Roadmap step 3a, final part: remove the numbered home page fields after
// `homeSections` copied them into `sections`. Documents without `sections`
// are skipped so no content can be lost.
//
//   npx sanity migrations run removeLegacyHomeFields                # dry run
//   npx sanity migrations run removeLegacyHomeFields --no-dry-run   # apply

const legacyFields = [
  'section1Title',
  'section1Content',
  'section2Title',
  'section2Activities',
  'section3Title',
  'section3Content',
  'section3Image',
  'section4Title',
  'section4Content',
  'section5Title',
  'section5Content',
  'moreStoriesTitle',
]

export default defineMigration({
  title: 'Remove the legacy numbered home page fields',
  documentTypes: ['homePage'],
  migrate: {
    document(doc) {
      const home = doc as {sections?: unknown[]} & Record<string, unknown>
      if (!home.sections?.length) return []

      return legacyFields
        .filter((field) => home[field] !== undefined)
        .map((field) => at(field, unset()))
    },
  },
})
