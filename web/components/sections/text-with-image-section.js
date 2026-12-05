import { stegaClean } from '@sanity/client/stega'
import Image from 'next/image'
import Container from '../container'
import PostBody from '../post-body'
import SectionTitle from './section-title'
import { sanityImageLoader, urlForImage } from '../../lib/sanity'

export default function TextWithImageSection({ section }) {
  const { image } = section
  const src = image?.asset
    ? urlForImage(image).width(1000).height(1000).fit('crop').url()
    : null
  const imageLeft = stegaClean(section.imagePosition) === 'left'

  return (
    <section id={section._key} className="py-16 md:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className={imageLeft ? 'md:order-2' : undefined}>
          <SectionTitle>{section.title}</SectionTitle>
          <PostBody content={section.content} lead />
        </div>
        {src && (
          <Image
            key={src}
            loader={sanityImageLoader}
            width={1000}
            height={1000}
            sizes="(min-width: 768px) 40vw, 100vw"
            placeholder={image.asset?.metadata?.lqip ? 'blur' : 'empty'}
            blurDataURL={image.asset?.metadata?.lqip}
            className={`h-auto w-full bg-mist ${imageLeft ? 'md:order-1' : ''}`}
            src={src}
            alt={stegaClean(image.alt || '')}
          />
        )}
      </Container>
    </section>
  )
}
