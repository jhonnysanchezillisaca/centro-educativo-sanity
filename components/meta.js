import Head from 'next/head'
import { urlForImage } from '../lib/sanity'

export default function Meta({ ogImage }) {
  const socialImage = ogImage
    ? urlForImage(ogImage).width(1200).height(630).fit('crop').url()
    : null

  return (
    <Head>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/favicon/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon/favicon-16x16.png"
      />
      <link rel="manifest" href="/favicon/site.webmanifest" />
      <link rel="shortcut icon" href="/favicon/favicon.ico" />
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="msapplication-config" content="/favicon/browserconfig.xml" />
      <meta name="theme-color" content="#000000" />
      <meta
        name="description"
        content="Web del Institut Bahá'í al sud de Sabadell"
      />
      <meta property="og:locale" content="ca_ES" />
      {socialImage && (
        <meta key="ogImage" property="og:image" content={socialImage} />
      )}
    </Head>
  )
}
