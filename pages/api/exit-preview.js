export default async function exitPreview(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).json({ message: 'Method not allowed' })
  }

  res.setDraftMode({ enable: false })
  return res.redirect(307, '/')
}
