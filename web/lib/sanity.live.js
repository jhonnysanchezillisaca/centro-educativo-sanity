import { createClient } from '@sanity/client'
import { sanityConfig } from './config'

export const liveClient = createClient({
  ...sanityConfig,
  stega: {
    enabled: true,
    studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL,
  },
})
