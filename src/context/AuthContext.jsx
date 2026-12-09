import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { SEED_USERS } from '../data/seedData'
import {
  getLocalItem,
  getSessionItem,
  removeLocalItem,
  removeSessionItem,
  setLocalItem,
  setSessionItem,
} from '../services/storageService'

const USERS_KEY = 'estatehub_users'
const SESSION_KEY = 'estatehub_session'
const RESET_KEY = 'estatehub_password_reset'

const AuthContext = createContext(null)

const sanitizeUser = (user) => {
  if (!user) return null
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone || '',
    city: user.city || '',
    bio: user.bio || '',
    createdAt: user.createdAt,
  }
}

const initializeUsers = () => {
  const stored = getLocalItem(USERS_KEY, null)
  if (Array.isArray(stored) && stored.length > 0) {
    return stored
  }
  setLocalItem(USERS_KEY, SEED_USERS)
  return SEED_USERS
}

const initializeSessionUser = (users) => {
  const session = getLocalItem(SESSION_KEY, null)
  if (!session?.id) return null
  const found = users.find((u) => u.id === session.id)
  if (!found) {
    removeLocalItem(SESSION_KEY)
    return null
  }
  return sanitizeUser(found)
}

// eslint-disable-next-line react-refresh/only-export-components
export const getDashboardPath = (role) => {
  if (role === 'admin') return '/admin/dashboard'
  if (role === 'seller') return '/seller/dashboard'
  return '/buyer/dashboard'
}

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => initializeUsers())
  const [currentUser, setCurrentUser] = useState(() =>
    initializeSessionUser(initializeUsers()),
  )

  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers)
    setLocalItem(USERS_KEY, nextUsers)
  }, [])

  const login = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase()
      const matched = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
      )

      if (!matched) {
        return { ok: false, error: 'Invalid email address or password.' }
      }

      const safeUser = sanitizeUser(matched)
      setCurrentUser(safeUser)
      setLocalItem(SESSION_KEY, { id: matched.id, role: matched.role })
      return { ok: true, user: safeUser }
    },
    [users],
  )

  const register = useCallback(
    ({ name, email, password, phone, city, role }) => {
      // Public registration is strictly restricted to buyer or seller
      const safeRole = role === 'seller' ? 'seller' : 'buyer'
      const normalizedEmail = email.trim().toLowerCase()

      const duplicate = users.some(
        (u) => u.email.toLowerCase() === normalizedEmail,
      )
      if (duplicate) {
        return {
          ok: false,
          error: 'An account with this email address already exists.',
        }
      }

      const newUser = {
        id: `user-${safeRole}-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: safeRole,
        phone: phone.trim(),
        city: city.trim(),
        bio: '',
        createdAt: new Date().toISOString(),
      }

      const nextUsers = [...users, newUser]
      persistUsers(nextUsers)

      const safeUser = sanitizeUser(newUser)
      setCurrentUser(safeUser)
      setLocalItem(SESSION_KEY, { id: newUser.id, role: newUser.role })
      return { ok: true, user: safeUser }
    },
    [users, persistUsers],
  )

  const logout = useCallback(() => {
    setCurrentUser(null)
    removeLocalItem(SESSION_KEY)
  }, [])

  const deleteUser = useCallback(
    (userId) => {
      const target = users.find((u) => u.id === userId)
      if (!target) return { ok: false, error: 'User not found.' }
      if (target.role === 'admin') {
        return { ok: false, error: 'Admin accounts cannot be deleted.' }
      }
      const nextUsers = users.filter((u) => u.id !== userId)
      persistUsers(nextUsers)
      return { ok: true }
    },
    [users, persistUsers],
  )

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) {
        return { ok: false, error: 'No active session found.' }
      }

      const nextUsers = users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              name: updates.name?.trim() ?? u.name,
              phone: updates.phone?.trim() ?? u.phone,
              city: updates.city?.trim() ?? u.city,
              bio: updates.bio?.trim() ?? u.bio,
            }
          : u,
      )

      persistUsers(nextUsers)
      const updated = nextUsers.find((u) => u.id === currentUser.id)
      const safeUser = sanitizeUser(updated)
      setCurrentUser(safeUser)
      return { ok: true, user: safeUser }
    },
    [currentUser, users, persistUsers],
  )

  const changePassword = useCallback(
    ({ currentPassword, newPassword }) => {
      if (!currentUser) {
        return { ok: false, error: 'No active session found.' }
      }

      const existing = users.find((u) => u.id === currentUser.id)
      if (!existing || existing.password !== currentPassword) {
        return { ok: false, error: 'Current password is incorrect.' }
      }

      const nextUsers = users.map((u) =>
        u.id === currentUser.id ? { ...u, password: newPassword } : u,
      )
      persistUsers(nextUsers)
      return { ok: true }
    },
    [currentUser, users, persistUsers],
  )

  const requestPasswordReset = useCallback(
    (email) => {
      const normalizedEmail = email.trim().toLowerCase()
      const matched = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail,
      )

      if (!matched) {
        return {
          ok: false,
          error: 'No account found with that email address.',
        }
      }

      const demoCode = String(Math.floor(100000 + Math.random() * 900000))
      setSessionItem(RESET_KEY, {
        email: normalizedEmail,
        code: demoCode,
        expiresAt: Date.now() + 15 * 60 * 1000,
      })

      return { ok: true, demoCode, email: normalizedEmail }
    },
    [users],
  )

  const resetPasswordWithCode = useCallback(
    ({ email, code, newPassword }) => {
      const normalizedEmail = email.trim().toLowerCase()
      const stored = getSessionItem(RESET_KEY, null)

      if (!stored || stored.email !== normalizedEmail) {
        return {
          ok: false,
          error: 'Reset session not found. Please request a new code.',
        }
      }

      if (Date.now() > stored.expiresAt) {
        removeSessionItem(RESET_KEY)
        return {
          ok: false,
          error: 'Reset code expired. Please request a new code.',
        }
      }

      if (stored.code !== code.trim()) {
        return { ok: false, error: 'Invalid verification code.' }
      }

      const nextUsers = users.map((u) =>
        u.email.toLowerCase() === normalizedEmail
          ? { ...u, password: newPassword }
          : u,
      )
      persistUsers(nextUsers)
      removeSessionItem(RESET_KEY)
      return { ok: true }
    },
    [users, persistUsers],
  )

  const value = useMemo(
    () => ({
      currentUser,
      users: users.map(sanitizeUser),
      isAuthenticated: Boolean(currentUser),
      login,
      register,
      logout,
      deleteUser,
      updateProfile,
      changePassword,
      requestPasswordReset,
      resetPasswordWithCode,
    }),
    [
      currentUser,
      users,
      login,
      register,
      logout,
      deleteUser,
      updateProfile,
      changePassword,
      requestPasswordReset,
      resetPasswordWithCode,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
