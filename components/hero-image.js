import Image from 'next/image'
import { stegaClean } from '@sanity/client/stega'
import { sanityImageLoader, urlForImage } from '../lib/sanity'

export default function HeroImage({ image: source, title }) {
  if (!source) return null

  const src = urlForImage(source).width(2000).fit('crop').url()
  const blurDataURL = source.asset?.metadata?.lqip
  const alt = stegaClean(source.alt || title || '')

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
      <Image
        key={src}
        loader={sanityImageLoader}
        src={src}
        alt={alt}
        fill
        preload
        sizes="100vw"
        placeholder={blurDataURL ? 'blur' : 'empty'}
        blurDataURL={blurDataURL}
        className="object-cover"
      />
    </div>
  )
}
