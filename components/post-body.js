import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { getImageDimensions } from '@sanity/asset-utils'
import { urlForImage } from '../lib/sanity'
import markdownStyles from './markdown-styles.module.css'

function RichTextImage({ value }) {
  if (!value) return null

  let image

  try {
    const src = urlForImage(value).width(1600).url()
    if (!src) return null

    const { width, height } = getImageDimensions(value)
    image = { src, width, height }
  } catch {
    return null
  }

  return (
    <figure className="my-6">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 768px, 100vw"
        alt={value.alt || ''}
        className="h-auto w-full"
      />
      {value.caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-600">
          {value.caption}
        </figcaption>
      )}
    </figure>
  )
}

const components = {
  types: {
    image: RichTextImage,
  },
}

export default function PostBody({ content }) {
  if (!content || (Array.isArray(content) && content.length === 0)) {
    return null
  }

  return (
    <div className={`max-w-6xl text-lg mx-auto ${markdownStyles.markdown}`}>
      {typeof content === 'string' ? (
        <p>{content}</p>
      ) : (
        <PortableText value={content} components={components} />
      )}
    </div>
  )
}
