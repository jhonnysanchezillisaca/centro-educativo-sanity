import { useQuery } from '@sanity/react-loader'
import { useRouter } from 'next/router'
import ProgrammePage from '../../components/programme-page'
import { defaultLocale, getLocale, getUiCopy } from '../../lib/i18n'
import { activitiesQuery, activitiesSlugsQuery } from '../../lib/queries'
import {
  loadQuery,
  loadQueryOptions,
  sanityClient,
} from '../../lib/sanity.server'

function ActivityContent({ draftMode, initial, locale, slug }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const { data } = useQuery(activitiesQuery, { locale, slug }, { initial })

  if (!data?.activity) return null

  const { activity, moreActivities, settings, homeTitle, notification } = data

  return (
    <ProgrammePage
      item={activity}
      more={moreActivities}
      moreTitle={copy.moreActivities}
      basePath="/activitats"
      site={{ settings, homeTitle, notification }}
      draftMode={draftMode}
    />
  )
}

export default function Activity(props) {
  return <ActivityContent key={`${props.slug}-${props.locale}`} {...props} />
}

export async function getStaticProps({ draftMode = false, locale, params }) {
  const queryLocale = getLocale(locale)
  const initial = await loadQuery(
    activitiesQuery,
    { locale: queryLocale, slug: params.slug },
    loadQueryOptions({ draftMode }),
  )

  if (!initial.data?.activity) {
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
  const activities = await sanityClient.fetch(activitiesSlugsQuery)
  const paths = activities.flatMap(({ availableLocales, slug }) =>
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
