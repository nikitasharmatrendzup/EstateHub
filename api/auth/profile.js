import {
  getSessionFromRequest,
  isAdminEmail,
  setSessionCookie,
} from '../_lib/session.js'

export default function handler(req, res) {
  if (req.method !== 'PATCH') {
    res.setHeader('Allow', 'PATCH')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const session = getSessionFromRequest(req)
  if (!session) {
    return res.status(401).json({ error: 'Authentication required.' })
  }

  const { name, phone, city, bio } = req.body || {}
  const role = isAdminEmail(session.email)
    ? 'admin'
    : session.role === 'seller'
      ? 'seller'
      : 'buyer'

  const updatedUser = {
    id: session.id,
    sub: session.sub,
    name: typeof name === 'string' && name.trim().length >= 2 ? name.trim() : session.name,
    email: session.email,
    picture: session.picture || '',
    role,
    phone: typeof phone === 'string' ? phone.trim() : session.phone || '',
    city: typeof city === 'string' ? city.trim() : session.city || '',
    bio: typeof bio === 'string' ? bio.trim().slice(0, 300) : session.bio || '',
    createdAt: session.createdAt,
  }

  setSessionCookie(req, res, updatedUser)
  return res.status(200).json({ user: updatedUser })
}
