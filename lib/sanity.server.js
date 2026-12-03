import { createClient } from '@sanity/client'
import { sanityConfig } from './config'

export const sanityClient = createClient(sanityConfig)

export const previewClient = createClient({
  ...sanityConfig,
  token: process.env.SANITY_API_TOKEN,
  perspective: 'drafts',
})

export const getClient = (draftMode = false) =>
  draftMode ? previewClient : sanityClient
