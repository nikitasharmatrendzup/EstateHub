import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Building2,
  Eye,
  EyeOff,
  Home,
  Info,
  UserPlus,
} from 'lucide-react'
import Button from '../../components/common/Button'
import { getDashboardPath, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const registerSchema = z
  .object({
    role: z.enum(['buyer', 'seller'], {
      message: 'Please select Buyer or Seller.',
    }),
    name: z.string().trim().min(2, 'Please enter your full name.'),
    email: z.string().trim().email('Please enter a valid email address.'),
    phone: z
      .string()
      .trim()
      .min(10, 'Please enter a valid 10-digit phone number.')
      .max(16, 'Phone number is too long.'),
    city: z.string().trim().min(2, 'Please enter your city.'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters long.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

const RegisterPage = () => {
  const { currentUser, isAuthenticated, register: registerUser } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [authError, setAuthError] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'buyer',
      name: '',
      email: '',
      phone: '',
      city: '',
      password: '',
      confirmPassword: '',
    },
  })

  if (isAuthenticated && currentUser) {
    return <Navigate to={getDashboardPath(currentUser.role)} replace />
  }

  const onSubmit = (data) => {
    setAuthError('')
    const result = registerUser(data)
    if (!result.ok) {
      setAuthError(result.error)
      return
    }

    toast.success(`Account created. Welcome to EstateHub, ${result.user.name}.`)
    navigate(getDashboardPath(result.user.role), { replace: true })
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="rounded-2xl border border-beige bg-white p-8 shadow-sm sm:p-10"
      >
        <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          Create Your EstateHub Account
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Register as a Buyer to save and compare residences, or as a Seller to list
          and manage properties.
        </p>

        {authError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 border border-red-700/40 bg-red-50/70 p-4 text-sm text-red-900"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" />
            <span>{authError}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-8 space-y-6"
        >
          {/* Role Selector (Buyer or Seller only) */}
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive">
              Account Type
            </span>
            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('buyer')
                  setValue('role', 'buyer', { shouldValidate: true })
                }}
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
                onClick={() => {
                  setSelectedRole('seller')
                  setValue('role', 'seller', { shouldValidate: true })
                }}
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
            {errors.role && (
              <p className="mt-1 text-xs text-red-700">{errors.role.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                placeholder="Ananya Verma"
                {...register('name')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                placeholder="ananya@example.com"
                {...register('email')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-phone"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Phone Number
              </label>
              <input
                id="reg-phone"
                type="tel"
                placeholder="+91 98765 43210"
                {...register('phone')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-city"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                City
              </label>
              <input
                id="reg-city"
                type="text"
                placeholder="New Delhi"
                {...register('city')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-700">{errors.city.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 6 characters"
                  {...register('password')}
                  className="w-full border border-beige bg-warm-white/40 py-3 pr-11 pl-3.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-charcoal/60 hover:text-charcoal"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Confirm Password
              </label>
              <input
                id="reg-confirm-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter password"
                {...register('confirmPassword')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-beige bg-warm-white/60 p-4 text-xs leading-relaxed text-charcoal/75">
            <Info size={16} className="mt-0.5 shrink-0 text-muted-olive" />
            <span>
              Frontend demonstration only: accounts are stored locally in your
              browser’s LocalStorage and are not encrypted or synced to a server.
            </span>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="large"
            className="w-full cursor-pointer"
          >
            <UserPlus size={17} />
            <span>Create Account</span>
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-charcoal/75">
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
