import { createClient } from '@sanity/client'
import { sanityConfig, stegaConfig } from './config'

export const liveClient = createClient({
  ...sanityConfig,
  stega: { ...stegaConfig, enabled: true },
})
