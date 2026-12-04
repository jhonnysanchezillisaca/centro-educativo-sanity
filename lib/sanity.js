import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityConfig } from './config'

const imageBuilder = createImageUrlBuilder(sanityConfig)

export const urlForImage = (source) =>
  imageBuilder.image(source).auto('format').fit('max')

export function sanityImageLoader({ src, width, quality }) {
  const url = new URL(src)

  if (url.protocol !== 'https:' || url.hostname !== 'cdn.sanity.io') {
    throw new Error('Only HTTPS images from cdn.sanity.io are allowed')
  }

  const originalWidth = Number(url.searchParams.get('w'))
  const originalHeight = Number(url.searchParams.get('h'))

  if (originalWidth > 0 && originalHeight > 0) {
    const height = Math.round((width * originalHeight) / originalWidth)
    url.searchParams.set('h', String(height))
  }

  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality || 75))
  url.searchParams.set('auto', 'format')

  return url.toString()
}
