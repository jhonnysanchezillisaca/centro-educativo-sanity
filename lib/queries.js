const imageProjection = `{
  ...,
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
  title,
  excerpt,
  "coverImage": coverImage ${imageProjection},
  "slug": slug.current,
`

const activityCardFields = `
  _id,
  title,
  subtitle,
  excerpt,
  "coverImage": coverImage ${imageProjection},
  "slug": slug.current,
`

const notificationProjection = `{
  content,
  url
}`

export const indexQuery = `
*[_type == "post"] | order(date desc, _updatedAt desc) {
  ${postCardFields}
}`

export const postQuery = `
{
  "post": *[_type == "post" && slug.current == $slug] | order(_updatedAt desc) [0] {
    "content": content ${portableTextProjection},
    date,
    ${postCardFields}
  },
  "morePosts": *[_type == "post" && slug.current != $slug] | order(date desc, _updatedAt desc) [0...2] {
    ${postCardFields}
  },
  "pageTitle": *[_type == "homePage"] | order(_updatedAt desc) [0] {
    title
  },
  "notification": *[_type == "notification"] | order(_updatedAt desc) [0] ${notificationProjection}
}`

export const activitiesQuery = `
{
  "activity": *[_type == "activity" && slug.current == $slug] | order(_updatedAt desc) [0] {
    "content": content ${portableTextProjection},
    ${activityCardFields}
  },
  "moreActivities": *[_type == "activity" && slug.current != $slug] | order(_updatedAt desc) [0...4] {
    ${activityCardFields}
  },
  "pageTitle": *[_type == "homePage"] | order(_updatedAt desc) [0] {
    title
  },
  "notification": *[_type == "notification"] | order(_updatedAt desc) [0] ${notificationProjection}
}`

export const notificationQuery = `
*[_type == "notification"] | order(_updatedAt desc) [0] ${notificationProjection}
`

export const homeQuery = `
*[_type == "homePage"] | order(_updatedAt desc) [0] {
  title,
  subtitle,
  "mainImage": mainImage ${imageProjection},
  section1Title,
  "section1Content": section1Content ${portableTextProjection},
  section2Title,
  "section2Activities": section2Activities[]->{
    ${activityCardFields}
  },
  section3Title,
  "section3Content": section3Content ${portableTextProjection},
  "section3Image": section3Image ${imageProjection},
  section4Title,
  "section4Content": section4Content ${portableTextProjection},
  section5Title,
  "section5Content": section5Content ${portableTextProjection},
  moreStoriesTitle,
}`

export const postSlugsQuery = `
*[_type == "post" && defined(slug.current)][].slug.current
`

export const activitiesSlugsQuery = `
*[_type == "activity" && defined(slug.current)][].slug.current
`

export const previewDocumentQuery = `
*[_type in ["post", "activity"] && slug.current == $slug] | order(_updatedAt desc) [0] {
  _type,
  "slug": slug.current
}
`
