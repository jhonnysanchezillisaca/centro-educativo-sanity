import { previewDocumentQuery } from '../../lib/queries'
import { previewClient } from '../../lib/sanity.server'

const previewPaths = {
  post: '/posts/',
  activity: '/activitats/',
}

export default async function preview(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const configuredSecret = process.env.SANITY_PREVIEW_SECRET
  const { secret, slug } = req.query

  if (
    !configuredSecret ||
    !process.env.SANITY_API_TOKEN ||
    typeof secret !== 'string' ||
    secret.length === 0 ||
    secret !== configuredSecret ||
    typeof slug !== 'string' ||
    slug.length === 0
  ) {
    return res
      .status(401)
      .json({ message: 'Invalid preview configuration or credentials' })
  }

  const document = await previewClient.fetch(previewDocumentQuery, { slug })

  if (!document || !previewPaths[document._type]) {
    return res.status(401).json({ message: 'Invalid slug' })
  }

  res.setDraftMode({ enable: true })
  return res.redirect(307, `${previewPaths[document._type]}${document.slug}`)
}
