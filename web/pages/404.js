import Link from 'next/link'
import { useRouter } from 'next/router'
import Container from '../components/container'
import Layout from '../components/layout'
import { getLocale, getUiCopy, locales } from '../lib/i18n'
import { layoutQuery } from '../lib/queries'
import { loadQuery, loadQueryOptions } from '../lib/sanity.server'

export default function NotFound({ site }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))

  return (
    <Layout
      availableLocales={locales}
      description={copy.notFoundDescription}
      site={site}
      title={copy.notFoundTitle}
    >
      <Container>
        <div className="mx-auto mb-32 max-w-2xl text-center">
          <p className="mb-4 text-lg font-semibold text-gray-600">404</p>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tighter">
            {copy.notFoundTitle}
          </h1>
          <p className="mb-8 text-lg">{copy.notFoundDescription}</p>
          <Link
            href="/"
            className="rounded bg-gray-300 px-4 py-2 text-lg font-bold text-gray-800 transition-colors hover:bg-gray-400"
          >
            {copy.goHome}
          </Link>
        </div>
      </Container>
    </Layout>
  )
}

export async function getStaticProps({ locale }) {
  const { data: site } = await loadQuery(
    layoutQuery,
    { locale: getLocale(locale) },
    loadQueryOptions(),
  )

  return { props: { site }, revalidate: 60 }
}
