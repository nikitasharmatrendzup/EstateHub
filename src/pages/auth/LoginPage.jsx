import { useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  AlertCircle,
  Compass,
  Eye,
  EyeOff,
  Home,
  LogIn,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Button from '../../components/common/Button'
import { getDashboardPath, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const LOGIN_VISUAL_IMAGE =
  'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80'

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
})

const EDITORIAL_HIGHLIGHTS = [
  {
    label: 'Verified Residences',
    icon: ShieldCheck,
  },
  {
    label: 'Curated Neighbourhoods',
    icon: Compass,
  },
  {
    label: 'Editorial Presentation',
    icon: Sparkles,
  },
]

const LoginPage = () => {
  const { currentUser, isAuthenticated, login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const visualRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 24])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  if (isAuthenticated && currentUser) {
    const fallback = getDashboardPath(currentUser.role)
    return <Navigate to={location.state?.from?.pathname || fallback} replace />
  }

  const onSubmit = (data) => {
    setAuthError('')
    const result = login(data.email, data.password)
    if (!result.ok) {
      setAuthError(result.error)
      return
    }

    toast.success(`Welcome back, ${result.user.name}.`)
    const redirectTo =
      location.state?.from?.pathname || getDashboardPath(result.user.role)
    navigate(redirectTo, { replace: true })
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Sign In Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col justify-center rounded-3xl border border-beige bg-white p-8 shadow-sm sm:p-10 lg:col-span-5"
        >
          <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Sign In to EstateHub
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Access your saved residences, property inquiries, and personalised
            marketplace dashboard.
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

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...register('email')}
                className="mt-1.5 w-full rounded-xl border border-beige bg-warm-white/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-muted-olive transition-colors hover:text-charcoal"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  {...register('password')}
                  className="w-full rounded-xl border border-beige bg-warm-white/40 py-3 pr-11 pl-4 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-charcoal/60 transition-colors hover:text-charcoal"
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

            <Button
              type="submit"
              variant="primary"
              size="large"
              className="w-full"
            >
              <LogIn size={17} />
              <span>Sign In</span>
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-charcoal/75">
            New to EstateHub?{' '}
            <Link
              to="/register"
              className="font-semibold text-charcoal underline underline-offset-4 hover:text-muted-olive"
            >
              Create an Account
            </Link>
          </p>
        </motion.div>

        {/* Right Column: Editorial Architectural Image + Text Showcase */}
        <motion.aside
          ref={visualRef}
          initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="group relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl border border-beige bg-charcoal p-8 text-warm-white shadow-lg sm:p-10 lg:col-span-7 lg:min-h-[600px]"
        >
          {/* Parallax + Scroll-Zoom Background Image */}
          <motion.img
            src={LOGIN_VISUAL_IMAGE}
            alt="Sunlit contemporary architectural residence with natural stone and timber"
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-charcoal/25" />

          {/* Top Floating Decorative Architectural Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-charcoal/55 px-4 py-2 text-xs font-medium text-warm-white backdrop-blur-md"
            >
              <Home size={14} className="text-beige" />
              {/* <span>EstateHub Architectural Portfolio</span> */}
            </motion.div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-beige backdrop-blur-md sm:inline-flex"
            >
              <Sparkles size={16} />
            </motion.div>
          </div>

          {/* Bottom Editorial Content */}
          <div className="relative z-10 mt-auto pt-24">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="max-w-xl font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[42px]"
            >
              Find a Place That Feels Like Home.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-warm-white/85 sm:text-base"
            >
              Discover exceptional properties, connect with trusted professionals,
              and make your next move with confidence. Your journey to the perfect
              property starts with EstateHub.
            </motion.p>

            {/* Decorative Vector Icon Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6"
            >
              {EDITORIAL_HIGHLIGHTS.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-warm-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/20"
                >
                  <Icon size={14} className="text-beige" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}

export default LoginPage
