import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Building2,
  Home,
  Loader2,
  ShieldCheck,
} from 'lucide-react'
import GoogleSignInButton from '../../components/auth/GoogleSignInButton'
import { getDashboardPath, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const RegisterPage = () => {
  const { currentUser, isAuthenticated, isLoading, signInWithGoogle } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [submitting, setSubmitting] = useState(false)
  const [authError, setAuthError] = useState('')

  if (!isLoading && isAuthenticated && currentUser) {
    return <Navigate to={getDashboardPath(currentUser.role)} replace />
  }

  const handleGoogleRegister = async (credential) => {
    setAuthError('')
    setSubmitting(true)
    const result = await signInWithGoogle({
      credential,
      mode: 'register',
      requestedRole: selectedRole,
    })
    setSubmitting(false)

    if (!result.ok) {
      setAuthError(result.error)
      return
    }

    toast.success(`Welcome to EstateHub, ${result.user.name}.`)
    navigate(getDashboardPath(result.user.role), { replace: true })
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-16 sm:py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="rounded-3xl border border-beige bg-white p-8 shadow-sm sm:p-10"
      >
        <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          Create Your EstateHub Account
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Choose your marketplace role below, then register securely using your
          Google account.
        </p>

        {authError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-50/70 p-4 text-sm text-red-900"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" />
            <span>{authError}</span>
          </div>
        )}

        {/* Role Selector (Buyer or Seller only) */}
        <div className="mt-8">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive">
            Select Account Type
          </span>
          <div className="mt-2.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedRole('buyer')}
              aria-pressed={selectedRole === 'buyer'}
              className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                selectedRole === 'buyer'
                  ? 'border-charcoal bg-warm-white'
                  : 'border-beige bg-white hover:border-charcoal/50'
              }`}
            >
              <Home size={20} className="mt-0.5 shrink-0 text-muted-olive" />
              <div>
                <p className="text-sm font-semibold text-charcoal">
                  Buyer / Renter
                </p>
                <p className="mt-1 text-xs text-charcoal/70">
                  Save wishlists, compare homes, and contact owners.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('seller')}
              aria-pressed={selectedRole === 'seller'}
              className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                selectedRole === 'seller'
                  ? 'border-charcoal bg-warm-white'
                  : 'border-beige bg-white hover:border-charcoal/50'
              }`}
            >
              <Building2 size={20} className="mt-0.5 shrink-0 text-muted-olive" />
              <div>
                <p className="text-sm font-semibold text-charcoal">
                  Seller / Owner
                </p>
                <p className="mt-1 text-xs text-charcoal/70">
                  Publish property listings and manage buyer inquiries.
                </p>
              </div>
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <GoogleSignInButton
            text="signup_with"
            disabled={submitting || isLoading}
            onCredential={handleGoogleRegister}
            onError={(msg) => setAuthError(msg)}
          />

          {submitting && (
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-muted-olive">
              <Loader2 size={15} className="animate-spin" />
              <span>Creating your account...</span>
            </div>
          )}

          <div className="flex items-start gap-3 rounded-xl border border-beige bg-warm-white/60 p-4 text-xs leading-relaxed text-charcoal/75">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-muted-olive" />
            <span>
              Admin privileges cannot be selected during registration and are
              assigned exclusively on the server via verified allowlist.
            </span>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-charcoal/75">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-charcoal underline underline-offset-4 hover:text-muted-olive"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </section>
  )
}

export default RegisterPage
