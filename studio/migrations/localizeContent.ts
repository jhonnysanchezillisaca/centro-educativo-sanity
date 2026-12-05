import {at, defineMigration, patch, set} from 'sanity/migrate'
import {
  contentTranslations,
  type DocumentTranslation,
  type Locale,
} from './contentTranslations.ts'

type PortableTextChild = {
  _key: string
  _type: string
  marks?: string[]
  text?: string
  [key: string]: unknown
}

type PortableTextBlock = {
  _key: string
  _type: string
  children?: PortableTextChild[]
  markDefs?: Array<{_key: string; _type: string; [key: string]: unknown}>
  [key: string]: unknown
}

type LocalizedFields = {
  scalar: string[]
  portableText: string[]
}

const localizedFieldsByType: Record<string, LocalizedFields> = {
  post: {
    scalar: ['title', 'excerpt'],
    portableText: ['content'],
  },
  activity: {
    scalar: ['title', 'subtitle'],
    portableText: ['excerpt', 'content'],
  },
  homePage: {
    scalar: [
      'title',
      'subtitle',
      'section1Title',
      'section2Title',
      'section3Title',
      'section4Title',
      'section5Title',
      'moreStoriesTitle',
    ],
    portableText: [
      'section1Content',
      'section3Content',
      'section4Content',
      'section5Content',
    ],
  },
  notification: {
    scalar: ['content'],
    portableText: [],
  },
}

function isLocaleValue(value: unknown, typeName: string): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as {_type?: string})._type === typeName
  )
}

function hasLocalizedShape(document: Record<string, unknown>): boolean {
  return (
    isLocaleValue(document.title, 'localeString') ||
    isLocaleValue(document.content, 'localePortableText') ||
    isLocaleValue(document.section1Content, 'localePortableText') ||
    isLocaleValue(document.excerpt, 'localePortableText')
  )
}

function localizeScalar({
  document,
  documentId,
  field,
  translation,
}: {
  document: Record<string, unknown>
  documentId: string
  field: string
  translation: DocumentTranslation
}) {
  const source = document[field]

  if (source === undefined) return undefined
  if (typeof source !== 'string') {
    throw new Error(
      `${documentId}: expected scalar field "${field}" to be a string before localization`,
    )
  }

  const target = translation.scalar?.[field]
  if (target === undefined) {
    throw new Error(`${documentId}: missing translation for scalar field "${field}"`)
  }

  return {
    _type: 'localeString',
    [translation.sourceLocale]: source,
    [translation.targetLocale]: target,
  }
}

function localizePortableText({
  source,
  documentId,
  field,
  translation,
}: {
  source: unknown
  documentId: string
  field: string
  translation: DocumentTranslation
}) {
  if (source === undefined) return undefined
  if (!Array.isArray(source)) {
    throw new Error(
      `${documentId}: expected Portable Text field "${field}" to be an array before localization`,
    )
  }

  const translations = translation.portableText?.[field]
  if (!translations) {
    throw new Error(`${documentId}: missing translations for Portable Text field "${field}"`)
  }

  const translatedBlocks = source.map((block: PortableTextBlock) => ({
    ...block,
    children: block.children?.map((child) => {
      if (typeof child.text !== 'string' || child.text.trim() === '') return child

      const translatedText = translations[child._key]
      if (translatedText === undefined) {
        throw new Error(
          `${documentId}: missing ${translation.targetLocale} translation for ${field}.${child._key}`,
        )
      }

      return {...child, text: translatedText}
    }),
  }))

  return {
    _type: 'localePortableText',
    [translation.sourceLocale]: source,
    [translation.targetLocale]: translatedBlocks,
  }
}

export default defineMigration({
  title: 'Localize posts, activities, home, and notifications in Catalan and Spanish',
  documentTypes: ['post', 'activity', 'homePage', 'notification'],
  migrate: {
    document(document) {
      const documentId = document._id
      const translation = contentTranslations[documentId]

      if (!translation) return
      if (hasLocalizedShape(document)) return

      const fields = localizedFieldsByType[document._type]
      if (!fields) return

      const patches = []

      for (const field of fields.scalar) {
        const localizedValue = localizeScalar({
          document,
          documentId,
          field,
          translation,
        })

        if (localizedValue !== undefined) {
          patches.push(at([field], set(localizedValue)))
        }
      }

      for (const field of fields.portableText) {
        const localizedValue = localizePortableText({
          source: document[field],
          documentId,
          field,
          translation,
        })

        if (localizedValue !== undefined) {
          patches.push(at([field], set(localizedValue)))
        }
      }

      const availableLocales: Locale[] = ['ca', 'es']
      patches.push(at(['availableLocales'], set(availableLocales)))

      return patch(documentId, patches)
    },
  },
})
