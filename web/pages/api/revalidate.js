import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook'
import { localizedPath, locales } from '../../lib/i18n'
import { sanityClient } from '../../lib/sanity.server'

// Called by a Sanity GROQ webhook on publish/unpublish/delete so changes appear
// immediately instead of after the 60 s ISR window. Setup: docs/roadmap.md (repo root).
//
// The site is small and the notification and post lists appear on many pages,
// so every page is regenerated in every locale rather than tracking
// dependencies. The optional webhook projection
//   {"slugs": [before().slug.current, after().slug.current], _type}
// also refreshes a removed or renamed slug so it returns 404 straight away.

export const config = {
  api: {
    // The signature is computed over the exact raw body.
    bodyParser: false,
  },
}

const routePrefixes = {
  post: '/noticies',
  activity: '/activitats',
  socialAction: '/accio-social',
  page: '',
}

// Fixed pages without a document of their own.
const staticPaths = ['/', '/noticies']

const pagesQuery = `{
  "post": *[_type == "post" && defined(slug.current)].slug.current,
  "activity": *[_type == "activity" && defined(slug.current)].slug.current,
  "socialAction": *[_type == "socialAction" && defined(slug.current)].slug.current,
  "page": *[_type == "page" && defined(slug.current)].slug.current,
}`

async function readRawBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

function parsePayload(body) {
  try {
    return JSON.parse(body)
  } catch {
    return {}
  }
}

function pathsFor(slugsByType, payload) {
  const paths = new Set(
    staticPaths.flatMap((path) =>
      locales.map((locale) => localizedPath(locale, path)),
    ),
  )
  const slugs = Object.fromEntries(
    Object.keys(routePrefixes).map((type) => [
      type,
      new Set(slugsByType[type]),
    ]),
  )

  if (slugs[payload?._type] && Array.isArray(payload.slugs)) {
    for (const slug of payload.slugs) {
      if (typeof slug === 'string' && slug) slugs[payload._type].add(slug)
    }
  }

  for (const [type, typeSlugs] of Object.entries(slugs)) {
    for (const slug of typeSlugs) {
      for (const locale of locales) {
        paths.add(
          localizedPath(
            locale,
            `${routePrefixes[type]}/${encodeURIComponent(slug)}`,
          ),
        )
      }
    }
  }

  return [...paths]
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return res
      .status(500)
      .json({ message: 'SANITY_REVALIDATE_SECRET is not configured' })
  }

  const body = await readRawBody(req)
  const signature = req.headers[SIGNATURE_HEADER_NAME]

  if (
    typeof signature !== 'string' ||
    !(await isValidSignature(body, signature, secret))
  ) {
    return res.status(401).json({ message: 'Invalid signature' })
  }

  const slugsByType = await sanityClient.fetch(pagesQuery)
  const paths = pathsFor(slugsByType, parsePayload(body))
  const results = await Promise.allSettled(
    paths.map((path) => res.revalidate(path)),
  )
  const failed = paths.filter(
    (_, index) => results[index].status !== 'fulfilled',
  )

  // Paths that now return 404 (unpublished language, deleted document) can be
  // reported as failures; they are listed for the Sanity webhook log.
  return res.status(failed.length === paths.length ? 500 : 200).json({
    revalidated: paths.length - failed.length,
    failed,
  })
}
