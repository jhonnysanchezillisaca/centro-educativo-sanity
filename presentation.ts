import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from 'sanity/presentation'

export const presentationResolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {
      route: '/posts/:slug',
      filter: '_type == "post" && slug.current == $slug',
    },
    {
      route: '/activitats/:slug',
      filter: '_type == "activity" && slug.current == $slug',
    },
    {
      route: '/',
      type: 'homePage',
    },
  ]),
  locations: {
    post: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (document) => ({
        locations: document?.slug
          ? [{title: document.title || 'Untitled post', href: `/posts/${document.slug}`}]
          : [],
      }),
    }),
    activity: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (document) => ({
        locations: document?.slug
          ? [
              {
                title: document.title || 'Untitled activity',
                href: `/activitats/${document.slug}`,
              },
            ]
          : [],
      }),
    }),
    homePage: defineLocations({
      select: {title: 'title'},
      resolve: (document) => ({
        locations: [{title: document?.title || 'Home page', href: '/'}],
      }),
    }),
    notification: defineLocations({
      message: 'Notifications are displayed on the home page',
      tone: 'positive',
    }),
  },
}
