import { validatePreviewUrl } from '@sanity/preview-url-secret'
import { previewClient } from '../../../lib/sanity.server'

export default async function enableDraftMode(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).json({ message: 'Method not allowed' })
  }

  if (!req.url) {
    return res.status(500).json({ message: 'Missing request URL' })
  }

  if (!process.env.SANITY_API_TOKEN) {
    return res.status(500).json({ message: 'Preview is not configured' })
  }

  try {
    const { isValid, redirectTo = '/' } = await validatePreviewUrl(
      previewClient,
      req.url,
    )

    if (!isValid) {
      return res
        .status(401)
        .json({ message: 'Invalid or expired preview secret' })
    }

    res.setDraftMode({ enable: true })
    res.writeHead(307, { Location: redirectTo })
    return res.end()
  } catch (error) {
    console.error('Unable to enable Sanity preview', error)
    return res.status(500).json({ message: 'Unable to enable preview' })
  }
}
