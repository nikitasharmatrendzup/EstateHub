import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, Info, KeyRound } from 'lucide-react'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const requestSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
})

const resetSchema = z
  .object({
    code: z.string().trim().length(6, 'Enter the 6-digit demo verification code.'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

const ForgotPasswordPage = () => {
  const { requestPasswordReset, resetPasswordWithCode } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [targetEmail, setTargetEmail] = useState('')
  const [demoCode, setDemoCode] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const requestForm = useForm({
    resolver: zodResolver(requestSchema),
    defaultValues: { email: '' },
  })

  const resetForm = useForm({
    resolver: zodResolver(resetSchema),
    defaultValues: { code: '', newPassword: '', confirmPassword: '' },
  })

  const handleRequestReset = ({ email }) => {
    setErrorMsg('')
    const res = requestPasswordReset(email)
    if (!res.ok) {
      setErrorMsg(res.error)
      return
    }
    setTargetEmail(res.email)
    setDemoCode(res.demoCode)
    setStep(2)
    toast.info('Demo verification code generated in SessionStorage.')
  }

  const handleResetPassword = ({ code, newPassword }) => {
    setErrorMsg('')
    const res = resetPasswordWithCode({
      email: targetEmail,
      code,
      newPassword,
    })
    if (!res.ok) {
      setErrorMsg(res.error)
      return
    }
    toast.success('Password updated. You can now sign in with your new password.')
    navigate('/login', { replace: true })
  }

  return (
    <section className="mx-auto max-w-xl px-6 py-16 sm:py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="rounded-2xl border border-beige bg-white p-8 shadow-sm sm:p-10"
      >
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive transition-colors hover:text-charcoal"
        >
          <ArrowLeft size={14} />
          <span>Back to Sign In</span>
        </Link>

        <h1 className="mt-5 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          {step === 1 ? 'Reset Your Password' : 'Enter Verification Code'}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          {step === 1
            ? 'Enter the email address associated with your EstateHub account to generate a local demonstration reset code.'
            : `Enter the 6-digit code generated for ${targetEmail} and choose a new password.`}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 border border-red-700/40 bg-red-50/70 p-4 text-sm text-red-900"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" />
            <span>{errorMsg}</span>
          </div>
        )}

        {step === 1 ? (
          <form
            onSubmit={requestForm.handleSubmit(handleRequestReset)}
            noValidate
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                placeholder="buyer@estatehub.com"
                {...requestForm.register('email')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
              {requestForm.formState.errors.email && (
                <p className="mt-1 text-xs text-red-700">
                  {requestForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="large"
              className="w-full cursor-pointer"
            >
              <KeyRound size={17} />
              <span>Generate Demo Reset Code</span>
            </Button>
          </form>
        ) : (
          <>
            <div className="mt-6 border border-muted-olive/50 bg-warm-white p-4 text-xs leading-relaxed text-charcoal">
              <div className="flex items-start gap-3">
                <Info size={17} className="mt-0.5 shrink-0 text-muted-olive" />
                <div>
                  <p className="font-semibold">
                    Frontend Demo Verification Code:{' '}
                    <span className="font-mono text-sm tracking-widest text-charcoal">
                      {demoCode}
                    </span>
                  </p>
                  <p className="mt-1 text-charcoal/75">
                    Because no email server is connected, your reset code is stored
                    in SessionStorage and displayed here for testing.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={resetForm.handleSubmit(handleResetPassword)}
              noValidate
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="reset-code"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  6-Digit Code
                </label>
                <input
                  id="reset-code"
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  {...resetForm.register('code')}
                  className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm tracking-widest text-charcoal focus:border-charcoal focus:outline-none"
                />
                {resetForm.formState.errors.code && (
                  <p className="mt-1 text-xs text-red-700">
                    {resetForm.formState.errors.code.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reset-new-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  New Password
                </label>
                <input
                  id="reset-new-password"
                  type="password"
                  placeholder="Minimum 6 characters"
                  {...resetForm.register('newPassword')}
                  className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                {resetForm.formState.errors.newPassword && (
                  <p className="mt-1 text-xs text-red-700">
                    {resetForm.formState.errors.newPassword.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reset-confirm-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  Confirm New Password
                </label>
                <input
                  id="reset-confirm-password"
                  type="password"
                  placeholder="Re-enter new password"
                  {...resetForm.register('confirmPassword')}
                  className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                {resetForm.formState.errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-700">
                    {resetForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="large"
                className="w-full cursor-pointer"
              >
                Update Password
              </Button>
            </form>
          </>
        )}
      </motion.div>
    </section>
  )
}

export default ForgotPasswordPage
