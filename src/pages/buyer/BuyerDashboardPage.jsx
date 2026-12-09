import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import {
  ArrowRight,
  Clock,
  Heart,
  MessageSquare,
  Scale,
  User,
} from 'lucide-react'
import Button from '../../components/common/Button'
import PropertyCard from '../../components/property/PropertyCard'
import { useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'

const STATUS_BADGES = {
  new: 'bg-charcoal text-warm-white',
  contacted: 'bg-muted-olive text-white',
  scheduled: 'bg-beige text-charcoal',
  closed: 'bg-warm-white text-charcoal/70 border border-beige',
}

const BuyerDashboardPage = () => {
  const { currentUser } = useAuth()
  const {
    wishlistProperties,
    compareProperties,
    recentProperties,
    inquiries,
  } = useMarketplace()
  const [activeTab, setActiveTab] = useState('wishlist')

  const myInquiries = useMemo(
    () =>
      inquiries.filter(
        (inq) =>
          inq.buyerId === currentUser?.id ||
          inq.email.toLowerCase() === currentUser?.email?.toLowerCase(),
      ),
    [inquiries, currentUser],
  )

  const tabs = [
    { id: 'wishlist', label: `Saved Wishlist (${wishlistProperties.length})`, icon: Heart },
    { id: 'inquiries', label: `My Inquiries (${myInquiries.length})`, icon: MessageSquare },
    { id: 'recent', label: `Recently Viewed (${recentProperties.length})`, icon: Clock },
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-beige pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Buyer Workspace
          </h1>
          <p className="mt-2 text-sm text-charcoal/75 sm:text-base">
            Welcome back, <span className="font-semibold text-charcoal">{currentUser?.name}</span>.
            Manage your saved residences, comparisons, and property inquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/compare">
            <Button variant="outline" size="small" className="cursor-pointer">
              <Scale size={15} />
              <span>Compare ({compareProperties.length}/3)</span>
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="secondary" size="small" className="cursor-pointer">
              <User size={15} />
              <span>Edit Profile</span>
            </Button>
          </Link>
          <Link to="/properties">
            <Button variant="primary" size="small" className="cursor-pointer">
              <span>Explore Properties</span>
              <ArrowRight size={15} />
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Saved Homes
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {wishlistProperties.length}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            In Comparison
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {compareProperties.length} / 3
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Submitted Inquiries
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {myInquiries.length}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Recently Viewed
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {recentProperties.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap gap-2 border-b border-beige">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-5 py-3.5 text-sm font-medium transition-colors ${
                active
                  ? 'border-charcoal text-charcoal'
                  : 'border-transparent text-charcoal/65 hover:text-charcoal'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-10">
        {activeTab === 'wishlist' &&
          (wishlistProperties.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {wishlistProperties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-beige bg-white px-6 py-16 text-center">
              <Heart size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                Your Wishlist Is Empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                Save apartments, villas, or independent homes while browsing so you
                can revisit and compare them anytime.
              </p>
              <div className="mt-6">
                <Link to="/properties">
                  <Button variant="primary" size="medium" className="cursor-pointer">
                    Browse Properties
                  </Button>
                </Link>
              </div>
            </div>
          ))}

        {activeTab === 'inquiries' &&
          (myInquiries.length > 0 ? (
            <div className="space-y-4">
              {myInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-beige bg-white p-6 shadow-xs sm:flex-row sm:items-start"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/properties/${inq.propertyId}`}
                        className="font-serif text-xl font-semibold text-charcoal hover:text-muted-olive"
                      >
                        {inq.propertyTitle}
                      </Link>
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                          STATUS_BADGES[inq.status] || STATUS_BADGES.new
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                      {inq.message}
                    </p>
                    <p className="mt-3 text-xs text-charcoal/55">
                      Sent on {format(new Date(inq.createdAt), 'MMM d, yyyy · h:mm a')}
                    </p>
                  </div>

                  <Link
                    to={`/properties/${inq.propertyId}`}
                    className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive hover:text-charcoal"
                  >
                    View Property
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-beige bg-white px-6 py-16 text-center">
              <MessageSquare size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                No Submitted Inquiries Yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                Use the Request Information form on any property detail page to
                contact the property owner.
              </p>
            </div>
          ))}

        {activeTab === 'recent' &&
          (recentProperties.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {recentProperties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-beige bg-white px-6 py-16 text-center">
              <Clock size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                No Recently Viewed Properties
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                Properties you open during this browser session will appear here
                automatically.
              </p>
            </div>
          ))}
      </div>
    </section>
  )
}

export default BuyerDashboardPage
