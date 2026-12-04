function getSafeRedirect(redirect) {
  if (typeof redirect !== 'string') return '/'

  const normalizedRedirect = redirect.trim()

  if (
    !normalizedRedirect.startsWith('/') ||
    normalizedRedirect.startsWith('//') ||
    normalizedRedirect.includes('\\')
  ) {
    return '/'
  }

  return normalizedRedirect
}

export default function disableDraftMode(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).json({ message: 'Method not allowed' })
  }

  res.setDraftMode({ enable: false })
  return res.redirect(307, getSafeRedirect(req.query?.redirect))
}
