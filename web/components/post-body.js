import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { stegaClean } from '@sanity/client/stega'
import { getImageDimensions } from '@sanity/asset-utils'
import { sanityImageLoader, urlForImage } from '../lib/sanity'
import markdownStyles from './markdown-styles.module.css'

function RichTextImage({ value }) {
  if (!value) return null

  let image

  try {
    const src = urlForImage(value).width(1600).url()
    if (!src) return null

    const { width, height } = getImageDimensions(value)
    image = {
      src,
      width,
      height,
      blurDataURL: value.asset?.metadata?.lqip,
    }
  } catch {
    return null
  }

  return (
    <figure className="my-6">
      <Image
        key={image.src}
        loader={sanityImageLoader}
        src={image.src}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 768px, 100vw"
        placeholder={image.blurDataURL ? 'blur' : 'empty'}
        blurDataURL={image.blurDataURL}
        alt={stegaClean(value.alt || '')}
        className="h-auto w-full bg-gray-100"
      />
      {value.caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-600">
          {value.caption}
        </figcaption>
      )}
    </figure>
  )
}

const emailPattern = /^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/

// Editors sometimes paste a bare email address as a link; treat it as mailto:.
function normalizeHref(href) {
  const clean = stegaClean(href || '').trim()
  if (emailPattern.test(clean)) return `mailto:${clean}`
  return clean
}

function RichTextLink({ value, children }) {
  const href = normalizeHref(value?.href)
  if (!href) return children

  const external = /^https?:\/\//i.test(href)

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

const components = {
  types: {
    image: RichTextImage,
  },
  marks: {
    link: RichTextLink,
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
