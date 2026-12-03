import Image from 'next/image'
import { urlForImage } from '../lib/sanity'

export default function CoverImage({
  title,
  image: source,
  preload = false,
  sizes = '100vw',
  alt,
}) {
  if (!source) {
    return <div className="aspect-[2/1] bg-gray-200" aria-hidden="true" />
  }

  const src = urlForImage(source).width(2000).height(1000).fit('crop').url()

  if (!src) {
    return <div className="aspect-[2/1] bg-gray-200" aria-hidden="true" />
  }

  return (
    <Image
      width={2000}
      height={1000}
      sizes={sizes}
      preload={preload}
      alt={alt ?? source.alt ?? (title ? `Imatge de portada de ${title}` : '')}
      src={src}
      className="h-auto w-full shadow-small transition-shadow duration-200 group-hover:shadow-medium"
    />
  )
}
