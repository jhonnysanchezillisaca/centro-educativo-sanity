import dynamic from 'next/dynamic'
import { Literata, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '../styles/index.css'

// Self-hosted at build time by next/font (no request to Google at runtime).
// The CSS variables are mapped to `font-serif` / `font-sans` in
// styles/index.css.
const literata = Literata({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-literata',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-source-sans',
})

const SanityVisualEditing = dynamic(
  () => import('../components/sanity-visual-editing'),
  { ssr: false },
)

function MyApp({ Component, pageProps }) {
  return (
    <div
      className={`${literata.variable} ${sourceSans.variable} font-sans text-[1.25rem] leading-[1.6]`}
    >
      <Component {...pageProps} />
      {pageProps.draftMode && <SanityVisualEditing />}
      <Analytics />
    </div>
  )
}

export default MyApp
