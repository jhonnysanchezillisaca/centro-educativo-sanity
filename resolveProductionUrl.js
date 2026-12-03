const previewSecret = 'MY_SECRET' // Use the value of SANITY_PREVIEW_SECRET
const projectUrl = 'http://localhost:3000'
const previewableTypes = new Set(['post', 'activity'])

export default function resolveProductionUrl(document) {
  const slug = document?.slug?.current

  if (!previewableTypes.has(document?._type) || !slug) {
    return null
  }

  const params = new URLSearchParams({ secret: previewSecret, slug })
  return `${projectUrl.replace(/\/$/, '')}/api/preview?${params}`
}
