export const sanityConfig = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  // ISR should read from the origin instead of reusing stale CDN responses.
  useCdn: false,
  apiVersion: '2025-02-19',
  perspective: 'published',
}

// Studio used by Visual Editing (click-to-edit links in Draft Mode). Stega
// encoding throws without it, so fall back to the deployed Studio when
// NEXT_PUBLIC_SANITY_STUDIO_URL is not set (it is not set on Vercel).
export const studioUrl =
  process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || 'https://cms.bahaisabadell.org'
