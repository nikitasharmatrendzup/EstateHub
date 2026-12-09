import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, KeyRound, Save, User } from 'lucide-react'
import Button from '../../components/common/Button'
import { getDashboardPath, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  phone: z
    .string()
    .trim()
    .min(10, 'Please enter a valid 10-digit phone number.')
    .max(16, 'Phone number is too long.'),
  city: z.string().trim().min(2, 'Please enter your city.'),
  bio: z.string().trim().max(300, 'Bio must be 300 characters or fewer.'),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password.'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters.'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

const ProfilePage = () => {
  const { currentUser, updateProfile, changePassword } = useAuth()
  const { toast } = useToast()

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: currentUser?.name || '',
      phone: currentUser?.phone || '',
      city: currentUser?.city || '',
      bio: currentUser?.bio || '',
    },
  })

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  const handleProfileSave = (data) => {
    const res = updateProfile(data)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success('Your profile details have been updated.')
  }

  const handlePasswordSave = (data) => {
    const res = changePassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success('Password updated successfully.')
    passwordForm.reset()
  }

  const memberSince = currentUser?.createdAt
    ? format(new Date(currentUser.createdAt), 'MMMM d, yyyy')
    : 'Recent'

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-beige pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Account Profile
          </h1>
          <p className="mt-2 text-sm text-charcoal/75 sm:text-base">
            Manage your personal details, city preferences, and account password.
          </p>
        </div>

        <Link to={getDashboardPath(currentUser?.role)}>
          <Button variant="secondary" size="medium" className="cursor-pointer">
            <span>Go to Dashboard</span>
            <ArrowRight size={16} />
          </Button>
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Account Summary Card */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-beige bg-white p-8 shadow-xs lg:col-span-4 lg:self-start"
        >
          <div className="inline-flex h-14 w-14 items-center justify-center border border-beige bg-warm-white text-charcoal">
            <User size={24} />
          </div>

          <h2 className="mt-5 font-serif text-2xl font-semibold text-charcoal">
            {currentUser?.name}
          </h2>
          <p className="mt-1 text-sm text-charcoal/70">{currentUser?.email}</p>

          <div className="mt-5 inline-block bg-charcoal px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-warm-white">
            {currentUser?.role}
          </div>

          <dl className="mt-8 space-y-3 border-t border-beige/80 pt-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-charcoal/60">City</dt>
              <dd className="font-medium text-charcoal">{currentUser?.city || '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-charcoal/60">Phone</dt>
              <dd className="font-medium text-charcoal">{currentUser?.phone || '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-charcoal/60">Member Since</dt>
              <dd className="font-medium text-charcoal">{memberSince}</dd>
            </div>
          </dl>
        </motion.aside>

        {/* Forms */}
        <div className="space-y-10 lg:col-span-8">
          {/* Edit Profile */}
          <div className="rounded-2xl border border-beige bg-white p-8 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Personal Information
            </h2>

            <form
              onSubmit={profileForm.handleSubmit(handleProfileSave)}
              noValidate
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    {...profileForm.register('name')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {profileForm.formState.errors.name && (
                    <p className="mt-1 text-xs text-red-700">
                      {profileForm.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Phone Number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    {...profileForm.register('phone')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {profileForm.formState.errors.phone && (
                    <p className="mt-1 text-xs text-red-700">
                      {profileForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-city"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  City
                </label>
                <input
                  id="profile-city"
                  type="text"
                  {...profileForm.register('city')}
                  className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                {profileForm.formState.errors.city && (
                  <p className="mt-1 text-xs text-red-700">
                    {profileForm.formState.errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="profile-bio"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  About / Preferences
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  {...profileForm.register('bio')}
                  className="mt-1.5 w-full resize-none border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                {profileForm.formState.errors.bio && (
                  <p className="mt-1 text-xs text-red-700">
                    {profileForm.formState.errors.bio.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="medium"
                className="cursor-pointer"
              >
                <Save size={16} />
                <span>Save Profile</span>
              </Button>
            </form>
          </div>

          {/* Change Password */}
          <div className="rounded-2xl border border-beige bg-white p-8 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Change Password
            </h2>

            <form
              onSubmit={passwordForm.handleSubmit(handlePasswordSave)}
              noValidate
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="current-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                >
                  Current Password
                </label>
                <input
                  id="current-password"
                  type="password"
                  {...passwordForm.register('currentPassword')}
                  className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
                {passwordForm.formState.errors.currentPassword && (
                  <p className="mt-1 text-xs text-red-700">
                    {passwordForm.formState.errors.currentPassword.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="new-password"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    New Password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    {...passwordForm.register('newPassword')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {passwordForm.formState.errors.newPassword && (
                    <p className="mt-1 text-xs text-red-700">
                      {passwordForm.formState.errors.newPassword.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirm-new-password"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm-new-password"
                    type="password"
                    {...passwordForm.register('confirmPassword')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {passwordForm.formState.errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-700">
                      {passwordForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                variant="secondary"
                size="medium"
                className="cursor-pointer"
              >
                <KeyRound size={16} />
                <span>Update Password</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProfilePage
