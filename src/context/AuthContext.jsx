import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { SEED_USERS } from '../data/seedData'
import {
  getLocalItem,
  removeLocalItem,
  removeSessionItem,
  setLocalItem,
} from '../services/storageService'

const DIRECTORY_KEY = 'estatehub_directory_users'
const LEGACY_USERS_KEY = 'estatehub_users'
const LEGACY_SESSION_KEY = 'estatehub_session'
const LEGACY_RESET_KEY = 'estatehub_password_reset'

const AuthContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export const getDashboardPath = (role) => {
  if (role === 'admin') return '/admin/dashboard'
  if (role === 'seller') return '/seller/dashboard'
  return '/buyer/dashboard'
}

const initDirectory = () => {
  const stored = getLocalItem(DIRECTORY_KEY, null)
  if (Array.isArray(stored) && stored.length > 0) {
    return stored
  }
  setLocalItem(DIRECTORY_KEY, SEED_USERS)
  return SEED_USERS
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [users, setUsers] = useState(() => initDirectory())

  const upsertDirectoryUser = useCallback((user) => {
    if (!user?.id) return
    setUsers((prev) => {
      const exists = prev.some((u) => u.id === user.id || u.email === user.email)
      const entry = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city || '',
        createdAt: user.createdAt || new Date().toISOString(),
      }
      const next = exists
        ? prev.map((u) =>
            u.id === user.id || u.email === user.email ? { ...u, ...entry } : u,
          )
        : [entry, ...prev]
      setLocalItem(DIRECTORY_KEY, next)
      return next
    })
  }, [])

  // Clean up legacy insecure auth/session keys and restore HttpOnly cookie session
  useEffect(() => {
    removeLocalItem(LEGACY_USERS_KEY)
    removeLocalItem(LEGACY_SESSION_KEY)
    removeSessionItem(LEGACY_RESET_KEY)

    let active = true
    const restoreSession = async () => {
      try {
        const res = await fetch('/api/auth/session', {
          method: 'GET',
          credentials: 'include',
        })
        if (!res.ok) {
          if (active) setCurrentUser(null)
          return
        }
        const data = await res.json()
        if (active) {
          setCurrentUser(data?.user || null)
          if (data?.user) {
            upsertDirectoryUser(data.user)
          }
        }
      } catch {
        if (active) setCurrentUser(null)
      } finally {
        if (active) setIsLoading(false)
      }
    }

    restoreSession()
    return () => {
      active = false
    }
  }, [upsertDirectoryUser])

  const signInWithGoogle = useCallback(
    async ({ credential, mode = 'login', requestedRole = 'buyer' }) => {
      try {
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ credential, mode, requestedRole }),
        })

        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data?.user) {
          return {
            ok: false,
            error: data?.error || 'Google authentication failed.',
          }
        }

        setCurrentUser(data.user)
        upsertDirectoryUser(data.user)
        return { ok: true, user: data.user }
      } catch {
        return {
          ok: false,
          error:
            'Unable to reach authentication server. In local development, run with `vercel dev` or test on your Vercel deployment.',
        }
      }
    },
    [upsertDirectoryUser],
  )

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
    } finally {
      setCurrentUser(null)
    }
  }, [])

  const updateProfile = useCallback(
    async (updates) => {
      if (!currentUser) {
        return { ok: false, error: 'No active session found.' }
      }

      try {
        const res = await fetch('/api/auth/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(updates),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data?.user) {
          return {
            ok: false,
            error: data?.error || 'Could not update profile.',
          }
        }
        setCurrentUser(data.user)
        upsertDirectoryUser(data.user)
        return { ok: true, user: data.user }
      } catch {
        return {
          ok: false,
          error: 'Unable to reach server to save profile.',
        }
      }
    },
    [currentUser, upsertDirectoryUser],
  )

  const deleteUser = useCallback(
    (userId) => {
      const target = users.find((u) => u.id === userId)
      if (!target) return { ok: false, error: 'User not found.' }
      if (target.role === 'admin') {
        return { ok: false, error: 'Admin accounts cannot be removed.' }
      }
      const next = users.filter((u) => u.id !== userId)
      setUsers(next)
      setLocalItem(DIRECTORY_KEY, next)
      return { ok: true }
    },
    [users],
  )

  const value = useMemo(
    () => ({
      currentUser,
      users,
      isLoading,
      isAuthenticated: Boolean(currentUser),
      signInWithGoogle,
      logout,
      updateProfile,
      deleteUser,
    }),
    [
      currentUser,
      users,
      isLoading,
      signInWithGoogle,
      logout,
      updateProfile,
      deleteUser,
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
