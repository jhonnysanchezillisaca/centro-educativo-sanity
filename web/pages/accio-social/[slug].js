// Social action and community life items (Sanity type `socialAction`).
import { useQuery } from '@sanity/react-loader'
import { useRouter } from 'next/router'
import ProgrammePage from '../../components/programme-page'
import { defaultLocale, getLocale, getUiCopy } from '../../lib/i18n'
import { socialActionQuery, socialActionSlugsQuery } from '../../lib/queries'
import {
  loadQuery,
  loadQueryOptions,
  sanityClient,
} from '../../lib/sanity.server'

function SocialActionContent({ draftMode, initial, locale, slug }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const { data } = useQuery(socialActionQuery, { locale, slug }, { initial })

  if (!data?.item) return null

  const { item, moreItems, settings, homeTitle, notification } = data

  return (
    <ProgrammePage
      item={item}
      more={moreItems}
      moreTitle={copy.moreSocialActions}
      basePath="/accio-social"
      columns="lg:grid-cols-3"
      site={{ settings, homeTitle, notification }}
      draftMode={draftMode}
    />
  )
}

export default function SocialAction(props) {
  return (
    <SocialActionContent key={`${props.slug}-${props.locale}`} {...props} />
  )
}

export async function getStaticProps({ draftMode = false, locale, params }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    socialActionQuery,
    { locale: queryLocale, slug: params.slug },
    loadQueryOptions({ draftMode }),
  )

  if (!initial.data?.item) {
    return { notFound: true, revalidate: 60 }
  }

  return {
    props: {
      draftMode,
      initial,
      locale: queryLocale,
      slug: params.slug,
    },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  const items = await sanityClient.fetch(socialActionSlugsQuery)
  const paths = items.flatMap(({ availableLocales, slug }) =>
    (availableLocales?.length ? availableLocales : [defaultLocale]).map(
      (locale) => ({
        params: { slug },
        ...(locale === defaultLocale ? {} : { locale }),
      }),
    ),
  )

  return {
    paths,
    fallback: 'blocking',
  }
}
