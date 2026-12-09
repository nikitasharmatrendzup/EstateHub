import { getSessionFromRequest, isAdminEmail } from '../_lib/session.js'

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  try {
    const session = getSessionFromRequest(req)
    if (!session) {
      return res.status(200).json({ user: null })
    }

    // Re-evaluate admin authorization on the server
    const role = isAdminEmail(session.email)
      ? 'admin'
      : session.role === 'seller'
        ? 'seller'
        : 'buyer'

    return res.status(200).json({
      user: {
        id: session.id,
        sub: session.sub,
        name: session.name,
        email: session.email,
        picture: session.picture || '',
        role,
        phone: session.phone || '',
        city: session.city || '',
        bio: session.bio || '',
        createdAt: session.createdAt,
      },
    })
  } catch {
    return res.status(200).json({ user: null })
  }
}
