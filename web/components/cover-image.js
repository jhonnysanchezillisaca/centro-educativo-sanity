import { stegaClean } from '@sanity/client/stega'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { getLocale, getUiCopy } from '../lib/i18n'
import { sanityImageLoader, urlForImage } from '../lib/sanity'

const detailFrameClassName =
  'relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-video lg:aspect-[2/1]'

// "7/5" -> { width: 1400, height: 1000 }
function cropSize(aspect) {
  const [a, b] = String(aspect).split('/').map(Number)
  const width = 1600
  return { width, height: a > 0 && b > 0 ? Math.round((width * b) / a) : 800 }
}

export default function CoverImage({
  title,
  image: source,
  preload = false,
  sizes = '100vw',
  alt,
  fit = 'crop',
  aspect = '2/1',
}) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const showFullImage = fit === 'contain'
  const crop = cropSize(aspect)
  const placeholderClassName = 'w-full bg-mist'

  if (!source) {
    return (
      <div
        className={showFullImage ? detailFrameClassName : placeholderClassName}
        style={showFullImage ? undefined : { aspectRatio: aspect }}
        aria-hidden="true"
      />
    )
  }

  const imageSource = showFullImage ? source.asset || source : source
  const src = showFullImage
    ? urlForImage(imageSource).width(2000).url()
    : urlForImage(imageSource)
        .width(crop.width)
        .height(crop.height)
        .fit('crop')
        .url()

  if (!src) {
    return (
      <div
        className={showFullImage ? detailFrameClassName : placeholderClassName}
        style={showFullImage ? undefined : { aspectRatio: aspect }}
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
      width={crop.width}
      height={crop.height}
      sizes={sizes}
      preload={preload}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      alt={imageAlt}
      src={src}
      className="h-auto w-full bg-mist"
    />
  )
}
