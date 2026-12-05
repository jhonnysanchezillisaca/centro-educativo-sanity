import {at, defineMigration, set} from 'sanity/migrate'

// Roadmap step 3c: activity excerpts were rich text (localePortableText) while
// post excerpts were plain text. Convert them to plain text (localeText):
// paragraphs are joined with a blank line; formatting such as bold is dropped
// (the website already showed excerpts as plain text).
//
//   npx sanity migrations run activityExcerptToText                # dry run
//   npx sanity migrations run activityExcerptToText --no-dry-run   # apply

type Block = {_type?: string; children?: Array<{text?: string}>}

const toPlainText = (blocks: Block[]) =>
  blocks
    .filter((block) => block._type === 'block')
    .map((block) => (block.children ?? []).map((child) => child.text ?? '').join(''))
    .map((text) => text.trim())
    .filter(Boolean)
    .join('\n\n')

export default defineMigration({
  title: 'Convert activity excerpts from rich text to plain text',
  documentTypes: ['activity'],
  migrate: {
    document(doc) {
      const excerpt = doc.excerpt as Record<string, unknown> | undefined
      if (!excerpt || excerpt._type === 'localeText') return []

      const converted: Record<string, string> = {}
      for (const locale of ['ca', 'es']) {
        const value = excerpt[locale]
        if (Array.isArray(value)) converted[locale] = toPlainText(value as Block[])
        else if (typeof value === 'string') converted[locale] = value
      }

      return at('excerpt', set({_type: 'localeText', ...converted}))
    },
  },
})
