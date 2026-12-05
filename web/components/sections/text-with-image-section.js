import { stegaClean } from '@sanity/client/stega'
import Image from 'next/image'
import PostBody from '../post-body'
import SectionTitle from './section-title'
import { sanityImageLoader, urlForImage } from '../../lib/sanity'

export default function TextWithImageSection({ section }) {
  const { image } = section
  const src = image?.asset
    ? urlForImage(image).width(800).height(800).fit('crop').url()
    : null
  const imageFirst = stegaClean(section.imagePosition) === 'left'

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle>{section.title}</SectionTitle>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:px-3">
        <div className={imageFirst ? 'md:order-2' : undefined}>
          <PostBody content={section.content} />
        </div>
        {src && (
          <div
            className={`row-start-1 mx-auto md:row-start-auto ${imageFirst ? 'md:order-1' : ''}`}
          >
            <Image
              key={src}
              loader={sanityImageLoader}
              width={400}
              height={400}
              sizes="(min-width: 768px) 50vw, 100vw"
              placeholder={image.asset?.metadata?.lqip ? 'blur' : 'empty'}
              blurDataURL={image.asset?.metadata?.lqip}
              className="inline-block h-auto w-full bg-gray-100"
              src={src}
              alt={stegaClean(image.alt || '')}
            />
          </div>
        )}
      </div>
    </section>
  )
}
