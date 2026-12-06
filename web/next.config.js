// Posts used to hold both news and ongoing programmes at /posts/:slug. The
// programmes became "Acció social" items (studio/migrations/newsAndSocialAction.ts)
// and the remaining posts are news at /noticies/:slug. Old links keep working;
// the /es prefix is handled automatically by i18n. Specific slugs first.
const movedPosts = {
  'castellano-basico-para-mujeres': '/accio-social/aprenentatge-de-llengues',
  'conversa-en-catala': '/accio-social/aprenentatge-de-llengues',
  'grup-de-dones': '/accio-social/grup-de-dones',
  'moments-de-pau': '/accio-social/espais-de-pau-i-meditacio',
  'festivals-de-families': '/accio-social/festivals-de-families',
  'suport-a-l-estudi': '/accio-social/suport-a-l-estudi',
  Colloquis: '/accio-social/colloquis',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...Object.entries(movedPosts).map(([slug, destination]) => ({
        source: `/posts/${slug}`,
        destination,
        permanent: true,
      })),
      { source: '/posts', destination: '/noticies', permanent: true },
      {
        source: '/posts/:slug',
        destination: '/noticies/:slug',
        permanent: true,
      },
    ]
  },
  i18n: {
    locales: ['ca', 'es'],
    defaultLocale: 'ca',
    localeDetection: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

module.exports = nextConfig
