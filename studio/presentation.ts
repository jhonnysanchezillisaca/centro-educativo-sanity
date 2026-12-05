import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from 'sanity/presentation'

type LocalizedLocationsDocument = {
  availableLocales?: string[]
  caTitle?: string
  esTitle?: string
  slug?: string
}

function hasLocale(
  document: LocalizedLocationsDocument | null | undefined,
  locale: string,
): boolean {
  return document?.availableLocales?.includes(locale) ?? false
}

function localizedTitle(
  document: LocalizedLocationsDocument | null | undefined,
  locale: 'ca' | 'es',
): string {
  const title = locale === 'ca' ? document?.caTitle : document?.esTitle
  return title || document?.caTitle || document?.esTitle || 'Sense títol'
}

export const presentationResolve: PresentationPluginOptions['resolve'] = {
  // Visual Editing (Next Pages Router) reports Catalan URLs with the locale
  // prefix (/ca/...), while links on the site have none, so both forms are
  // listed. Order matters: the first matching route wins, so the home pages
  // and fixed routes come before the generic /:slug page route.
  mainDocuments: defineDocuments([
    ...['/', '/ca', '/es'].map((route) => ({route, type: 'homePage'})),
    ...['', '/ca', '/es'].flatMap((prefix) => [
      {
        route: `${prefix}/posts/:slug`,
        filter: '_type == "post" && slug.current == $slug',
      },
      {
        route: `${prefix}/activitats/:slug`,
        filter: '_type == "activity" && slug.current == $slug',
      },
    ]),
    ...['', '/ca', '/es'].map((prefix) => ({
      route: `${prefix}/:slug`,
      filter: '_type == "page" && slug.current == $slug',
    })),
  ]),
  locations: {
    post: defineLocations({
      select: {
        caTitle: 'title.ca',
        esTitle: 'title.es',
        availableLocales: 'availableLocales',
        slug: 'slug.current',
      },
      resolve: (document) => ({
        locations: document?.slug
          ? [
              ...(hasLocale(document, 'ca')
                ? [
                    {
                      title: localizedTitle(document, 'ca'),
                      href: `/posts/${document.slug}`,
                    },
                  ]
                : []),
              ...(hasLocale(document, 'es')
                ? [
                    {
                      title: localizedTitle(document, 'es'),
                      href: `/es/posts/${document.slug}`,
                    },
                  ]
                : []),
            ]
          : [],
      }),
    }),
    activity: defineLocations({
      select: {
        caTitle: 'title.ca',
        esTitle: 'title.es',
        availableLocales: 'availableLocales',
        slug: 'slug.current',
      },
      resolve: (document) => ({
        locations: document?.slug
          ? [
              ...(hasLocale(document, 'ca')
                ? [
                    {
                      title: localizedTitle(document, 'ca'),
                      href: `/activitats/${document.slug}`,
                    },
                  ]
                : []),
              ...(hasLocale(document, 'es')
                ? [
                    {
                      title: localizedTitle(document, 'es'),
                      href: `/es/activitats/${document.slug}`,
                    },
                  ]
                : []),
            ]
          : [],
      }),
    }),
    page: defineLocations({
      select: {
        caTitle: 'title.ca',
        esTitle: 'title.es',
        availableLocales: 'availableLocales',
        slug: 'slug.current',
      },
      resolve: (document) => ({
        locations: document?.slug
          ? [
              ...(hasLocale(document, 'ca')
                ? [
                    {
                      title: localizedTitle(document, 'ca'),
                      href: `/${document.slug}`,
                    },
                  ]
                : []),
              ...(hasLocale(document, 'es')
                ? [
                    {
                      title: localizedTitle(document, 'es'),
                      href: `/es/${document.slug}`,
                    },
                  ]
                : []),
            ]
          : [],
      }),
    }),
    homePage: defineLocations({
      select: {
        caTitle: 'title.ca',
        esTitle: 'title.es',
        availableLocales: 'availableLocales',
      },
      resolve: (document) => ({
        locations: [
          ...(hasLocale(document, 'ca')
            ? [{title: localizedTitle(document, 'ca'), href: '/'}]
            : []),
          ...(hasLocale(document, 'es')
            ? [{title: localizedTitle(document, 'es'), href: '/es'}]
            : []),
        ],
      }),
    }),
    siteSettings: defineLocations({
      locations: [
        {title: 'Pàgina d’inici (català)', href: '/'},
        {title: 'Pàgina d’inici (castellà)', href: '/es'},
      ],
      message: 'Aquesta configuració es fa servir a totes les pàgines.',
      tone: 'positive',
    }),
    notification: defineLocations({
      select: {
        availableLocales: 'availableLocales',
      },
      resolve: (document) => ({
        locations: [
          ...(hasLocale(document, 'ca') ? [{title: 'Pàgina d’inici (català)', href: '/'}] : []),
          ...(hasLocale(document, 'es')
            ? [{title: 'Pàgina d’inici (castellà)', href: '/es'}]
            : []),
        ],
      }),
    }),
  },
}
