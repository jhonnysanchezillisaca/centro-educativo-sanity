import { stegaClean } from '@sanity/client/stega'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy } from '../lib/i18n'
import { sanityImageLoader, urlForImage } from '../lib/sanity'

const detailFrameClassName =
  'relative aspect-[4/3] overflow-hidden bg-gray-100 shadow-small sm:aspect-video lg:aspect-[2/1]'

export default function CoverImage({
  title,
  image: source,
  preload = false,
  sizes = '100vw',
  alt,
  fit = 'crop',
}) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const showFullImage = fit === 'contain'

  if (!source) {
    return (
      <div
        className={
          showFullImage ? detailFrameClassName : 'aspect-[2/1] bg-gray-200'
        }
        aria-hidden="true"
      />
    )
  }

  const imageSource = showFullImage ? source.asset || source : source
  const imageBuilder = urlForImage(imageSource).width(2000)
  const src = showFullImage
    ? imageBuilder.url()
    : imageBuilder.height(1000).fit('crop').url()

  if (!src) {
    return (
      <div
        className={
          showFullImage ? detailFrameClassName : 'aspect-[2/1] bg-gray-200'
        }
        aria-hidden="true"
      />
    )
  }

  const blurDataURL = source.asset?.metadata?.lqip
  const imageAlt = stegaClean(
    alt ?? source.alt ?? (title ? copy.coverImageFallback(title) : ''),
  )

  if (showFullImage) {
    return (
      <div className={detailFrameClassName}>
        <Image
          key={src}
          loader={sanityImageLoader}
          fill
          sizes={sizes}
          preload={preload}
          placeholder={blurDataURL ? 'blur' : 'empty'}
          blurDataURL={blurDataURL}
          alt={imageAlt}
          src={src}
          className="object-contain"
        />
      </div>
    )
  }

  return (
    <Image
      key={src}
      loader={sanityImageLoader}
      width={2000}
      height={1000}
      sizes={sizes}
      preload={preload}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      alt={imageAlt}
      src={src}
      className="h-auto w-full bg-gray-100 shadow-small"
    />
  )
}
