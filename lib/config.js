export const sanityConfig = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  // ISR should read from the origin instead of reusing stale CDN responses.
  useCdn: false,
  apiVersion: '2025-02-19',
  perspective: 'published',
}
