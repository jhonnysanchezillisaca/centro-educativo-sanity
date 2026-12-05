import Image from 'next/image'
import { getImageDimensions } from '@sanity/asset-utils'
import { stegaClean } from '@sanity/client/stega'
import { sanityImageLoader, urlForImage } from '../lib/sanity'

// Home page hero image, shown at its own aspect ratio (the current image is a
// wide collage that must not be cropped).
export default function HeroImage({ image: source, title }) {
  if (!source?.asset) return null

  let dimensions
  try {
    dimensions = getImageDimensions(source)
  } catch {
    dimensions = { width: 2000, height: 1000 }
  }

  const src = urlForImage(source).width(2000).url()
  const blurDataURL = source.asset?.metadata?.lqip
  const alt = stegaClean(source.alt || title || '')

  return (
    <Image
      key={src}
      loader={sanityImageLoader}
      src={src}
      alt={alt}
      width={dimensions.width}
      height={dimensions.height}
      preload
      sizes="(min-width: 1440px) 1440px, 100vw"
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      className="h-auto w-full"
    />
  )
}
