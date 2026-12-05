import dynamic from 'next/dynamic'
import '../styles/index.css'

const SanityVisualEditing = dynamic(
  () => import('../components/sanity-visual-editing'),
  { ssr: false },
)

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      {pageProps.draftMode && <SanityVisualEditing />}
    </>
  )
}

export default MyApp
