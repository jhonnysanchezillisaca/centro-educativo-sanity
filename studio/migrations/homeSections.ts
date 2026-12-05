import {at, defineMigration, set} from 'sanity/migrate'

// Roadmap step 3a: copy the home page's numbered fields into the ordered
// `sections` array, keeping the same page:
//
//   section1 (Qui som)            -> textBlock
//   section2 (Què fem)            -> activityGrid
//   section3 (Missió i visió)     -> textWithImage (without the blockquote)
//   blockquote inside section3    -> quoteBlock (quote + attribution)
//   section4 + section5           -> columnsBlock (Col·labora | Contacte)
//   moreStoriesTitle + post list  -> postGrid
//
// Portable Text is copied as-is (same `_key`s). Legacy fields are left in
// place; a later migration unsets them. Documents that already have
// `sections` are skipped, so re-running is a no-op.
//
//   npx sanity migrations run homeSections                # dry run
//   npx sanity migrations run homeSections --no-dry-run   # apply

type Span = {_type?: string; text?: string}
type Block = {_key?: string; _type?: string; style?: string; children?: Span[]}
type LocaleString = {_type?: string; ca?: string; es?: string}
type LocaleBlocks = {_type?: string; ca?: Block[]; es?: Block[]}

type HomePage = {
  sections?: unknown[]
  section1Title?: LocaleString
  section1Content?: LocaleBlocks
  section2Title?: LocaleString
  section2Activities?: Array<{_key: string; _ref: string; _type: 'reference'}>
  section3Title?: LocaleString
  section3Content?: LocaleBlocks
  section3Image?: Record<string, unknown>
  section4Title?: LocaleString
  section4Content?: LocaleBlocks
  section5Title?: LocaleString
  section5Content?: LocaleBlocks
  moreStoriesTitle?: LocaleString
}

const locales = ['ca', 'es'] as const

const hasText = (value?: LocaleString | LocaleBlocks) =>
  locales.some((locale) => {
    const localized = value?.[locale]
    return Array.isArray(localized) ? localized.length > 0 : Boolean(localized?.trim())
  })

const blockText = (block: Block) =>
  (block.children ?? []).map((child) => child.text ?? '').join('')

// «Quote…»\nAttribution  ->  {quote: 'Quote…', attribution: 'Attribution'}
function splitQuote(text: string): {quote: string; attribution?: string} {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  // Typographic apostrophes: Bahá'u'lláh -> Bahá’u’lláh
  const attribution = lines.length > 1 ? lines.pop()?.replace(/'/g, '’') : undefined
  const quote = lines
    .join('\n')
    .replace(/^[«“"]\s*/, '')
    .replace(/\s*[»”"]$/, '')
  return {quote, attribution}
}

export default defineMigration({
  title: 'Copy the numbered home page fields into ordered sections',
  documentTypes: ['homePage'],
  migrate: {
    document(doc) {
      const home = doc as unknown as HomePage
      if (home.sections?.length) return []

      const sections: Record<string, unknown>[] = []

      if (hasText(home.section1Title) || hasText(home.section1Content)) {
        sections.push({
          _key: 'qui-som',
          _type: 'textBlock',
          title: home.section1Title,
          content: home.section1Content,
        })
      }

      if (home.section2Activities?.length) {
        sections.push({
          _key: 'que-fem',
          _type: 'activityGrid',
          title: home.section2Title,
          activities: home.section2Activities,
        })
      }

      // Separate blockquotes from the rest of section 3, per language.
      const textWithoutQuote: LocaleBlocks = {_type: 'localePortableText'}
      const quote: {_type: 'localeText'; ca?: string; es?: string} = {_type: 'localeText'}
      let attribution: string | undefined
      for (const locale of locales) {
        const blocks = home.section3Content?.[locale]
        if (!blocks) continue
        textWithoutQuote[locale] = blocks.filter((block) => block.style !== 'blockquote')
        const quoteBlocks = blocks.filter((block) => block.style === 'blockquote')
        if (quoteBlocks.length > 0) {
          const split = splitQuote(quoteBlocks.map(blockText).join('\n'))
          quote[locale] = split.quote
          attribution ??= split.attribution
        }
      }

      if (hasText(home.section3Title) || hasText(textWithoutQuote)) {
        sections.push({
          _key: 'missio-i-visio',
          _type: home.section3Image ? 'textWithImage' : 'textBlock',
          title: home.section3Title,
          content: textWithoutQuote,
          ...(home.section3Image ? {image: home.section3Image, imagePosition: 'right'} : {}),
        })
      }

      if (quote.ca || quote.es) {
        sections.push({
          _key: 'cita',
          _type: 'quoteBlock',
          quote,
          ...(attribution ? {attribution} : {}),
        })
      }

      const columns = [
        {_key: 'collabora', title: home.section4Title, content: home.section4Content},
        {_key: 'contacte', title: home.section5Title, content: home.section5Content},
      ].filter((column) => hasText(column.title) || hasText(column.content))
      if (columns.length > 0) {
        sections.push({
          _key: 'collabora-i-contacte',
          _type: 'columnsBlock',
          columns: columns.map((column) => ({_type: 'column', ...column})),
        })
      }

      sections.push({
        _key: 'vida-comunitaria',
        _type: 'postGrid',
        title: home.moreStoriesTitle,
      })

      return at('sections', set(sections))
    },
  },
})
