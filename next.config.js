/** @type {import('next').NextConfig} */
const nextConfig = {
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
