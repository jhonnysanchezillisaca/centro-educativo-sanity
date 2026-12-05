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

const postCardFields = `
  _id,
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
  "excerpt": excerpt[$locale] ${portableTextProjection},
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
  },
  "homeTitle": *[_type == "homePage" && $locale in availableLocales] | order(_updatedAt desc) [0].title[$locale],
  "notification": *[${activeNotificationFilter}] | order(_updatedAt desc) [0] ${notificationProjection},
`

export const layoutQuery = `{
  ${layoutFields}
}`

export const indexQuery = `
*[_type == "post" && $locale in availableLocales] | order(date desc, _updatedAt desc) {
  ${postCardFields}
}`

export const postQuery = `
{
  "post": *[_type == "post" && slug.current == $slug && $locale in availableLocales] | order(_updatedAt desc) [0] {
    "content": content[$locale] ${portableTextProjection},
    date,
    ${postCardFields}
  },
  "morePosts": *[_type == "post" && slug.current != $slug && $locale in availableLocales] | order(date desc, _updatedAt desc) [0...2] {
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
  "moreActivities": *[_type == "activity" && slug.current != $slug && $locale in availableLocales] | order(_updatedAt desc) [0...4] {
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
  _type == "columnsBlock" => {
    "columns": columns[] {
      _key,
      "title": title[$locale],
      "content": content[$locale] ${portableTextProjection},
    },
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
  "section1Title": section1Title[$locale],
  "section1Content": section1Content[$locale] ${portableTextProjection},
  "section2Title": section2Title[$locale],
  "section2Activities": section2Activities[]->{
    ${activityCardFields}
  },
  "section3Title": section3Title[$locale],
  "section3Content": section3Content[$locale] ${portableTextProjection},
  "section3Image": section3Image ${imageProjection},
  "section4Title": section4Title[$locale],
  "section4Content": section4Content[$locale] ${portableTextProjection},
  "section5Title": section5Title[$locale],
  "section5Content": section5Content[$locale] ${portableTextProjection},
  "moreStoriesTitle": moreStoriesTitle[$locale],
  "sections": sections ${sectionsProjection},
  "availableLocales": availableLocales,
}`

export const postSlugsQuery = `
*[_type == "post" && defined(slug.current)] {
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
}`
