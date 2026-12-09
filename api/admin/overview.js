import { getSessionFromRequest, isAdminEmail } from '../_lib/session.js'

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const session = getSessionFromRequest(req)
  if (!session) {
    return res.status(401).json({ error: 'Authentication required.' })
  }

  if (session.role !== 'admin' || !isAdminEmail(session.email)) {
    return res.status(403).json({ error: 'Admin authorization required.' })
  }

  return res.status(200).json({
    authorized: true,
    adminEmail: session.email,
    verifiedAt: new Date().toISOString(),
  })
}
