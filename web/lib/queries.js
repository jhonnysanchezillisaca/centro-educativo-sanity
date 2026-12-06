// Document-level images store `alt` as a localeString ({ca, es}).
const imageProjection = `{
  ...,
  "alt": alt[$locale],
  asset-> {
    _id,
    url,
    metadata {
      lqip
    }
  }
}`

const portableTextProjection = `[]{
  ...,
  asset-> {
    _id,
    url,
    metadata {
      lqip
    }
  }
}`

// Activities and social action items are ordered by hand in the Studio
// (orderRank from @sanity/orderable-document-list). Documents without a rank
// go last. News (`post`) is ordered by date, newest first.
const manualOrder = `coalesce(orderRank, "~") asc, _updatedAt desc`
const newsOrder = `date desc, _createdAt desc`

const postCardFields = `
  _id,
  date,
  "title": title[$locale],
  "excerpt": excerpt[$locale],
  "coverImage": coverImage ${imageProjection},
  "slug": slug.current,
  "availableLocales": availableLocales,
`

const activityCardFields = `
  _id,
  "title": title[$locale],
  "subtitle": subtitle[$locale],
  "ages": ages[$locale],
  "excerpt": excerpt[$locale],
  "coverImage": coverImage ${imageProjection},
  "slug": slug.current,
  "availableLocales": availableLocales,
`

// `enabled` is missing on documents created before the toggle existed, so only
// an explicit `false` hides the banner. Time windows are evaluated when a page
// is rendered, so they apply after the next revalidation.
const activeNotificationFilter = `
  _type == "notification"
  && $locale in availableLocales
  && enabled != false
  && (!defined(startsAt) || dateTime(startsAt) <= dateTime(now()))
  && (!defined(endsAt) || dateTime(endsAt) > dateTime(now()))
`

const notificationProjection = `{
  "content": content[$locale],
  url,
  "availableLocales": availableLocales,
}`

const contactProjection = `{
  _key,
  "name": name[$locale],
  "address": address[$locale],
  mapUrl,
  email,
  phone,
  whatsapp,
  instagramUrl,
}`

// Data every page needs for its layout (header, meta tags, footer, banner).
// `siteSettings` is a singleton with a fixed ID. `homeTitle` is the fallback
// site name until the settings document is published.
const layoutFields = `
  "settings": *[_id == "siteSettings"][0] {
    "siteName": siteName[$locale],
    "description": description[$locale],
    "defaultImage": defaultImage ${imageProjection},
    "contacts": contacts[] ${contactProjection},
    "footerNote": footerNote[$locale],
    "menu": menu[] {
      _type == "reference" => @-> {
        _id,
        "title": title[$locale],
        "slug": slug.current,
        availableLocales,
      },
      _type == "menuLink" => {
        "_id": _key,
        "title": title[$locale],
        link,
      },
    },
  },
  "homeTitle": *[_type == "homePage" && $locale in availableLocales] | order(_updatedAt desc) [0].title[$locale],
  "notification": *[${activeNotificationFilter}] | order(_updatedAt desc) [0] ${notificationProjection},
`

export const layoutQuery = `{
  ${layoutFields}
}`

export const indexQuery = `
*[_type == "post" && $locale in availableLocales] | order(${newsOrder}) {
  ${postCardFields}
}`

export const newsQuery = `
{
  "posts": *[_type == "post" && $locale in availableLocales] | order(${newsOrder}) {
    ${postCardFields}
  },
  ${layoutFields}
}`

export const postQuery = `
{
  "post": *[_type == "post" && slug.current == $slug && $locale in availableLocales] | order(_updatedAt desc) [0] {
    "content": content[$locale] ${portableTextProjection},
    ${postCardFields}
  },
  "morePosts": *[_type == "post" && slug.current != $slug && $locale in availableLocales] | order(${newsOrder}) [0...3] {
    ${postCardFields}
  },
  ${layoutFields}
}`

export const activitiesQuery = `
{
  "activity": *[_type == "activity" && slug.current == $slug && $locale in availableLocales] | order(_updatedAt desc) [0] {
    "content": content[$locale] ${portableTextProjection},
    ${activityCardFields}
  },
  "moreActivities": *[_type == "activity" && slug.current != $slug && $locale in availableLocales] | order(${manualOrder}) [0...4] {
    ${activityCardFields}
  },
  ${layoutFields}
}`

export const socialActionQuery = `
{
  "item": *[_type == "socialAction" && slug.current == $slug && $locale in availableLocales] | order(_updatedAt desc) [0] {
    "content": content[$locale] ${portableTextProjection},
    ${activityCardFields}
  },
  "moreItems": *[_type == "socialAction" && slug.current != $slug && $locale in availableLocales] | order(${manualOrder}) [0...3] {
    ${activityCardFields}
  },
  ${layoutFields}
}`

// One projection per section type (see studio/schemas/sections.ts and
// components/sections/index.js). Unknown types only return _key/_type and are
// skipped by the renderer.
export const sectionsProjection = `[]{
  _key,
  _type,
  "title": title[$locale],
  _type == "textBlock" => {
    "content": content[$locale] ${portableTextProjection},
  },
  _type == "textWithImage" => {
    "content": content[$locale] ${portableTextProjection},
    "image": image ${imageProjection},
    imagePosition,
  },
  _type == "quoteBlock" => {
    "quote": quote[$locale],
    attribution,
  },
  _type == "activityGrid" => {
    "activities": activities[]-> {
      ${activityCardFields}
    },
  },
  _type == "socialActionGrid" => {
    "intro": intro[$locale] ${portableTextProjection},
    "items": items[]-> {
      ${activityCardFields}
    },
  },
  _type == "postGrid" => {
    limit,
  },
  _type == "columnsBlock" => {
    "columns": columns[] {
      _key,
      "title": title[$locale],
      "content": content[$locale] ${portableTextProjection},
    },
  },
  _type == "calloutBlock" => {
    "content": content[$locale] ${portableTextProjection},
    "linkLabel": linkLabel[$locale],
    link,
  },
  _type == "contactBlock" => {
    "intro": intro[$locale] ${portableTextProjection},
  },
}`

export const homeQuery = `
*[_type == "homePage" && $locale in availableLocales] | order(_updatedAt desc) [0] {
  "title": title[$locale],
  "subtitle": subtitle[$locale],
  "mainImage": mainImage ${imageProjection},
  "sections": sections ${sectionsProjection},
  "availableLocales": availableLocales,
}`

export const postSlugsQuery = `
*[_type == "post" && defined(slug.current)] {
  "slug": slug.current,
  "availableLocales": availableLocales,
}
`

export const socialActionSlugsQuery = `
*[_type == "socialAction" && defined(slug.current)] {
  "slug": slug.current,
  "availableLocales": availableLocales,
}
`

export const activitiesSlugsQuery = `
*[_type == "activity" && defined(slug.current)] {
  "slug": slug.current,
  "availableLocales": availableLocales,
}
`

export const sitemapQuery = `{
  "home": *[_type == "homePage"] | order(_updatedAt desc) [0] {
    availableLocales,
    _updatedAt,
  },
  "posts": *[_type == "post" && defined(slug.current)] {
    "slug": slug.current,
    availableLocales,
    _updatedAt,
  },
  "activities": *[_type == "activity" && defined(slug.current)] {
    "slug": slug.current,
    availableLocales,
    _updatedAt,
  },
  "socialActions": *[_type == "socialAction" && defined(slug.current)] {
    "slug": slug.current,
    availableLocales,
    _updatedAt,
  },
  "pages": *[_type == "page" && defined(slug.current)] {
    "slug": slug.current,
    availableLocales,
    _updatedAt,
  },
  "news": *[_type == "post"] | order(_updatedAt desc) [0] {
    _updatedAt,
  },
}`

// Generic pages (pages/[slug].js). Posts are only loaded when the page has a
// postGrid section.
export const pageQuery = `
{
  "page": *[_type == "page" && slug.current == $slug && $locale in availableLocales] | order(_updatedAt desc) [0] {
    _id,
    "title": title[$locale],
    "description": description[$locale],
    "slug": slug.current,
    availableLocales,
    "sections": sections ${sectionsProjection},
    "posts": select(
      count(sections[_type == "postGrid"]) > 0 => *[_type == "post" && $locale in availableLocales] | order(${newsOrder}) {
        ${postCardFields}
      },
      []
    ),
  },
  ${layoutFields}
}`

export const pageSlugsQuery = `
*[_type == "page" && defined(slug.current)] {
  "slug": slug.current,
  "availableLocales": availableLocales,
}
`
