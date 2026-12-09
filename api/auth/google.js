import { OAuth2Client } from 'google-auth-library'
import {
  getSessionFromRequest,
  isAdminEmail,
  setSessionCookie,
} from '../_lib/session.js'

const ALLOWED_ISSUERS = new Set([
  'accounts.google.com',
  'https://accounts.google.com',
])

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) {
    return res.status(500).json({
      error: 'Server Google Client ID (GOOGLE_CLIENT_ID) is not configured.',
    })
  }

  const { credential, mode = 'login', requestedRole = 'buyer' } = req.body || {}
  if (!credential || typeof credential !== 'string') {
    return res.status(400).json({ error: 'Missing Google ID token credential.' })
  }

  try {
    const client = new OAuth2Client(clientId)
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: clientId,
    })

    const payload = ticket.getPayload()
    if (!payload || !payload.sub || !payload.email) {
      return res.status(401).json({ error: 'Invalid Google token payload.' })
    }

    if (!ALLOWED_ISSUERS.has(payload.iss)) {
      return res.status(401).json({ error: 'Invalid Google token issuer.' })
    }

    if (!payload.email_verified) {
      return res.status(403).json({
        error: 'Your Google account email must be verified to sign in.',
      })
    }

    // Never accept an admin role from client input; assign only via server ADMIN_EMAILS
    const existingSession = getSessionFromRequest(req)
    let assignedRole = 'buyer'
    if (isAdminEmail(payload.email)) {
      assignedRole = 'admin'
    } else if (mode === 'register') {
      assignedRole = requestedRole === 'seller' ? 'seller' : 'buyer'
    } else if (
      existingSession?.sub === payload.sub &&
      (existingSession.role === 'buyer' || existingSession.role === 'seller')
    ) {
      assignedRole = existingSession.role
    } else if (requestedRole === 'seller') {
      assignedRole = 'seller'
    }

    const user = {
      id: `google_${payload.sub}`,
      sub: payload.sub,
      name: payload.name || payload.email.split('@')[0],
      email: payload.email.toLowerCase(),
      picture: payload.picture || '',
      role: assignedRole,
      phone:
        existingSession?.sub === payload.sub ? existingSession.phone || '' : '',
      city:
        existingSession?.sub === payload.sub ? existingSession.city || '' : '',
      bio:
        existingSession?.sub === payload.sub ? existingSession.bio || '' : '',
      createdAt:
        existingSession?.sub === payload.sub && existingSession.createdAt
          ? existingSession.createdAt
          : new Date().toISOString(),
    }

    setSessionCookie(req, res, user)
    return res.status(200).json({ user })
  } catch {
    return res.status(401).json({
      error: 'Google token verification failed. Please sign in again.',
    })
  }
}
