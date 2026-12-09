import { Link } from 'react-router-dom'
import { ArrowRight, LayoutDashboard, User } from 'lucide-react'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'

const ROLE_COPY = {
  buyer: {
    title: 'Buyer Dashboard',
    description:
      'Your Buyer workspace is active. Full saved wishlist management, property comparison, and inquiry tracking will be enabled in Milestone 3.',
    ctaLabel: 'Browse Properties',
    ctaTo: '/properties',
  },
  seller: {
    title: 'Seller Dashboard',
    description:
      'Your Seller workspace is active. Listing creation, image management, status tracking, and buyer inquiry responses will be enabled in Milestone 3.',
    ctaLabel: 'View Public Listings',
    ctaTo: '/properties',
  },
  admin: {
    title: 'Admin Dashboard',
    description:
      'Your Admin workspace is active. Marketplace analytics, listing approvals, and user management will be enabled in Milestone 3.',
    ctaLabel: 'View Public Listings',
    ctaTo: '/properties',
  },
}

const RoleDashboardPlaceholder = () => {
  const { currentUser } = useAuth()
  const config = ROLE_COPY[currentUser?.role] || ROLE_COPY.buyer

  return (
    <section className="mx-auto max-w-4xl px-6 py-20 sm:py-24 lg:px-10">
      <div className="border border-beige bg-white p-8 sm:p-12">
        <div className="inline-flex h-12 w-12 items-center justify-center border border-beige bg-warm-white text-muted-olive">
          <LayoutDashboard size={22} />
        </div>

        <h1 className="mt-6 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          {config.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-charcoal/75">
          Signed in as <span className="font-semibold text-charcoal">{currentUser?.name}</span>{' '}
          (<span className="capitalize">{currentUser?.role}</span>).
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70">
          {config.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link to={config.ctaTo}>
            <Button variant="primary" size="medium" className="cursor-pointer">
              <span>{config.ctaLabel}</span>
              <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="secondary" size="medium" className="cursor-pointer">
              <User size={16} />
              <span>Manage Profile</span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default RoleDashboardPlaceholder
