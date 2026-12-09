import crypto from 'node:crypto'

export const SESSION_COOKIE_NAME = 'estatehub_session'
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7 // 7 days

const getSessionSecret = () => {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 16) {
    throw new Error('SESSION_SECRET environment variable is missing or too short.')
  }
  return secret
}

const base64UrlEncode = (input) =>
  Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')

const base64UrlDecode = (str) => {
  const padLength = (4 - (str.length % 4)) % 4
  const padded = str.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat(padLength)
  return Buffer.from(padded, 'base64').toString('utf8')
}

export const isAdminEmail = (email) => {
  if (!email) return false
  const raw = process.env.ADMIN_EMAILS || ''
  const allowlist = raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
  return allowlist.includes(email.trim().toLowerCase())
}

export const signSessionToken = (userPayload) => {
  const secret = getSessionSecret()
  const nowSeconds = Math.floor(Date.now() / 1000)
  const payload = {
    ...userPayload,
    iat: nowSeconds,
    exp: nowSeconds + SESSION_MAX_AGE_SECONDS,
  }
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')

  return `${encodedPayload}.${signature}`
}

export const verifySessionToken = (token) => {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 2) return null

  const [encodedPayload, providedSig] = parts
  const secret = getSessionSecret()
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')

  const a = Buffer.from(providedSig)
  const b = Buffer.from(expectedSig)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encodedPayload))
    if (!parsed?.sub || !parsed?.exp) return null
    if (Math.floor(Date.now() / 1000) > parsed.exp) return null
    return parsed
  } catch {
    return null
  }
}

export const parseCookies = (req) => {
  const header = req.headers?.cookie || ''
  const cookies = {}
  header.split(';').forEach((pair) => {
    const idx = pair.indexOf('=')
    if (idx === -1) return
    const key = pair.slice(0, idx).trim()
    const val = pair.slice(idx + 1).trim()
    if (key) cookies[key] = decodeURIComponent(val)
  })
  return cookies
}

export const getSessionFromRequest = (req) => {
  const cookies = parseCookies(req)
  const token = cookies[SESSION_COOKIE_NAME]
  return verifySessionToken(token)
}

const isSecureRequest = (req) =>
  process.env.NODE_ENV === 'production' ||
  req.headers?.['x-forwarded-proto'] === 'https'

export const setSessionCookie = (req, res, userPayload) => {
  const token = signSessionToken(userPayload)
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_MAX_AGE_SECONDS}`,
  ]
  if (isSecureRequest(req)) {
    parts.push('Secure')
  }
  res.setHeader('Set-Cookie', parts.join('; '))
}

export const clearSessionCookie = (req, res) => {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    'Max-Age=0',
  ]
  if (isSecureRequest(req)) {
    parts.push('Secure')
  }
  res.setHeader('Set-Cookie', parts.join('; '))
}
