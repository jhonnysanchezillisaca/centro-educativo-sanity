import { createClient } from '@sanity/client'
import { loadQuery, setServerClient } from '@sanity/react-loader'
import { sanityConfig, studioUrl } from './config'

export const sanityClient = createClient(sanityConfig)

const serverClient = sanityClient.withConfig({
  token: process.env.SANITY_API_TOKEN,
  stega: {
    studioUrl,
  },
})

setServerClient(serverClient)

export const previewClient = serverClient.withConfig({ perspective: 'drafts' })

export const loadQueryOptions = ({ draftMode = false } = {}) => ({
  perspective: draftMode ? 'drafts' : 'published',
  stega: draftMode,
  useCdn: false,
})

export { loadQuery }
