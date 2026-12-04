import {defineArrayMember, defineField, defineType} from 'sanity'
import type {SanityDocument} from '@sanity/types'

export const localeIds = ['ca', 'es'] as const

export const localeOptions = [
  {title: 'Català', value: 'ca'},
  {title: 'Español', value: 'es'},
]

const localeFieldsets = [
  {name: 'catalan', title: 'Català', options: {collapsible: true}},
  {name: 'spanish', title: 'Español', options: {collapsible: true}},
]

export const localeString = defineType({
  name: 'localeString',
  title: 'Localized string',
  type: 'object',
  fieldsets: localeFieldsets,
  fields: [
    defineField({name: 'ca', title: 'Català', type: 'string', fieldset: 'catalan'}),
    defineField({name: 'es', title: 'Español', type: 'string', fieldset: 'spanish'}),
  ],
  preview: {
    select: {ca: 'ca', es: 'es'},
    prepare: ({ca, es}) => ({
      title: ca || es || 'Empty localized string',
      subtitle: ca && es ? 'Català · Español' : ca ? 'Català' : es ? 'Español' : 'Empty',
    }),
  },
})

export const localePortableText = defineType({
  name: 'localePortableText',
  title: 'Localized Portable Text',
  type: 'object',
  fieldsets: localeFieldsets,
  fields: [
    defineField({
      name: 'ca',
      title: 'Català',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
      fieldset: 'catalan',
    }),
    defineField({
      name: 'es',
      title: 'Español',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
      fieldset: 'spanish',
    }),
  ],
})

export const availableLocalesField = defineField({
  name: 'availableLocales',
  title: 'Available languages',
  description:
    'Languages that are complete enough to appear on the website. Publishing this document publishes every language together.',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'string',
      options: {list: localeOptions},
    }),
  ],
  initialValue: ['ca'],
  validation: (rule) =>
    rule.required().custom((value) => {
      if (!Array.isArray(value) || value.length === 0) {
        return 'Select at least one available language.'
      }

      if (new Set(value).size !== value.length) {
        return 'Each language can only be selected once.'
      }

      const supportedLocales = new Set<string>(localeIds)
      if (value.some((locale) => !supportedLocales.has(locale as string))) {
        return 'Select only supported languages.'
      }

      return true
    }),
})

export function localizedSlugSource(document: SanityDocument): string {
  const title = document?.title as {ca?: string; es?: string} | undefined
  return title?.ca || title?.es || ''
}

export function localizedDocumentPreview({withSlug = false} = {}) {
  return {
    select: {
      caTitle: 'title.ca',
      esTitle: 'title.es',
      availableLocales: 'availableLocales',
      ...(withSlug ? {slug: 'slug.current'} : {}),
    },
    prepare: ({caTitle, esTitle, availableLocales, slug}: {
      caTitle?: string
      esTitle?: string
      availableLocales?: string[]
      slug?: string
    }) => {
      const languages = (availableLocales ?? [])
        .map((locale) => (locale === 'ca' ? 'CA' : locale === 'es' ? 'ES' : locale))
        .join(' · ')
      const subtitle = [languages, slug].filter(Boolean).join(' · ')

      return {
        title: caTitle || esTitle || 'Untitled',
        subtitle,
      }
    },
  }
}

export function localizedNotificationPreview() {
  return {
    select: {
      caContent: 'content.ca',
      esContent: 'content.es',
      availableLocales: 'availableLocales',
    },
    prepare: ({caContent, esContent, availableLocales}: {
      caContent?: string
      esContent?: string
      availableLocales?: string[]
    }) => {
      const languages = (availableLocales ?? [])
        .map((locale) => (locale === 'ca' ? 'CA' : locale === 'es' ? 'ES' : locale))
        .join(' · ')

      return {
        title: caContent || esContent || 'Notification',
        subtitle: languages,
      }
    },
  }
}
