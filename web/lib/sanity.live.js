import { createClient } from '@sanity/client'
import { sanityConfig, studioUrl } from './config'

export const liveClient = createClient({
  ...sanityConfig,
  stega: {
    enabled: true,
    studioUrl,
  },
})
