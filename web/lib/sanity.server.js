import { createClient } from '@sanity/client'
import { loadQuery, setServerClient } from '@sanity/react-loader'
import { sanityConfig, stegaConfig } from './config'

export const sanityClient = createClient(sanityConfig)

const serverClient = sanityClient.withConfig({
  token: process.env.SANITY_API_TOKEN,
  stega: stegaConfig,
})

setServerClient(serverClient)

export const previewClient = serverClient.withConfig({ perspective: 'drafts' })

export const loadQueryOptions = ({ draftMode = false } = {}) => ({
  perspective: draftMode ? 'drafts' : 'published',
  stega: draftMode ? { ...stegaConfig, enabled: true } : false,
  useCdn: false,
})

export { loadQuery }
