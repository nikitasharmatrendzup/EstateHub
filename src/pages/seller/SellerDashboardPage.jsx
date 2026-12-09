import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import {
  Building2,
  Edit3,
  Eye,
  MessageSquare,
  Plus,
  Trash2,
  User,
} from 'lucide-react'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatINRPrice } from '../../data/properties'
import { useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'

const APPROVAL_STYLES = {
  approved: 'bg-muted-olive text-white',
  pending: 'bg-beige text-charcoal',
  rejected: 'bg-red-700 text-white',
}

const SellerDashboardPage = () => {
  const { currentUser } = useAuth()
  const {
    properties,
    inquiries,
    deleteProperty,
    setPropertyAvailability,
    updateInquiryStatus,
  } = useMarketplace()
  const { toast } = useToast()

  const [activeTab, setActiveTab] = useState('listings')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const myListings = useMemo(
    () => properties.filter((p) => p.sellerId === currentUser?.id),
    [properties, currentUser],
  )

  const myInquiries = useMemo(
    () => inquiries.filter((inq) => inq.sellerId === currentUser?.id),
    [inquiries, currentUser],
  )

  const approvedCount = myListings.filter(
    (p) => p.approvalStatus === 'approved' && p.availability === 'available',
  ).length
  const pendingCount = myListings.filter(
    (p) => p.approvalStatus === 'pending',
  ).length

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    deleteProperty(deleteTarget.id)
    toast.success(`"${deleteTarget.title}" deleted.`)
    setDeleteTarget(null)
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-beige pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Seller Workspace
          </h1>
          <p className="mt-2 text-sm text-charcoal/75 sm:text-base">
            Manage your property listings, track Admin approval status, and respond
            to buyer inquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/profile">
            <Button variant="secondary" size="small" className="cursor-pointer">
              <User size={15} />
              <span>Edit Profile</span>
            </Button>
          </Link>
          <Link to="/seller/properties/new">
            <Button variant="primary" size="small" className="cursor-pointer">
              <Plus size={16} />
              <span>Add Property</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Total Listings
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {myListings.length}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Live Publicly
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {approvedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Pending Review
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Buyer Inquiries
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {myInquiries.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap gap-2 border-b border-beige">
        <button
          type="button"
          onClick={() => setActiveTab('listings')}
          className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-5 py-3.5 text-sm font-medium transition-colors ${
            activeTab === 'listings'
              ? 'border-charcoal text-charcoal'
              : 'border-transparent text-charcoal/65 hover:text-charcoal'
          }`}
        >
          <Building2 size={16} />
          <span>My Listings ({myListings.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-5 py-3.5 text-sm font-medium transition-colors ${
            activeTab === 'inquiries'
              ? 'border-charcoal text-charcoal'
              : 'border-transparent text-charcoal/65 hover:text-charcoal'
          }`}
        >
          <MessageSquare size={16} />
          <span>Buyer Inquiries ({myInquiries.length})</span>
        </button>
      </div>

      {/* Listings Tab */}
      {activeTab === 'listings' && (
        <div className="mt-8 space-y-4">
          {myListings.length > 0 ? (
            myListings.map((property) => (
              <div
                key={property.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-beige bg-white p-6 shadow-xs lg:flex-row lg:items-center"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="aspect-[4/3] w-full rounded-xl object-cover sm:w-40"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          APPROVAL_STYLES[property.approvalStatus] ||
                          APPROVAL_STYLES.pending
                        }`}
                      >
                        {property.approvalStatus}
                      </span>
                      <span className="border border-beige bg-warm-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        For {property.listingType}
                      </span>
                    </div>

                    <h2 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                      {property.title}
                    </h2>
                    <p className="mt-1 text-xs text-charcoal/70">
                      {property.location}, {property.city} &middot;{' '}
                      {property.propertyType}
                    </p>
                    <p className="mt-2 font-serif text-lg font-medium text-charcoal">
                      {formatINRPrice(property.price, property.listingType)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    aria-label={`Availability for ${property.title}`}
                    value={property.availability}
                    onChange={(e) => {
                      setPropertyAvailability(property.id, e.target.value)
                      toast.info(`Availability updated to ${e.target.value}.`)
                    }}
                    className="border border-beige bg-warm-white/60 px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option value="available">Available</option>
                    <option value="inactive">Inactive</option>
                    <option value="sold">Sold</option>
                    <option value="rented">Rented</option>
                  </select>

                  <Link to={`/properties/${property.id}`}>
                    <Button variant="outline" size="small" className="cursor-pointer">
                      <Eye size={14} />
                      <span>Preview</span>
                    </Button>
                  </Link>

                  <Link to={`/seller/properties/edit/${property.id}`}>
                    <Button variant="secondary" size="small" className="cursor-pointer">
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => setDeleteTarget(property)}
                    className="cursor-pointer border-red-200 text-red-700 hover:border-red-700"
                  >
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-beige bg-white px-6 py-16 text-center">
              <Building2 size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                No Property Listings Yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                Create your first listing to submit it for review and showcase it on
                EstateHub.
              </p>
              <div className="mt-6">
                <Link to="/seller/properties/new">
                  <Button variant="primary" size="medium" className="cursor-pointer">
                    <Plus size={16} />
                    <span>Add Property</span>
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Inquiries Tab */}
      {activeTab === 'inquiries' && (
        <div className="mt-8 space-y-4">
          {myInquiries.length > 0 ? (
            myInquiries.map((inq) => (
              <div
                key={inq.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-beige bg-white p-6 shadow-xs md:flex-row md:items-start"
              >
                <div>
                  <Link
                    to={`/properties/${inq.propertyId}`}
                    className="font-serif text-xl font-semibold text-charcoal hover:text-muted-olive"
                  >
                    {inq.propertyTitle}
                  </Link>
                  <p className="mt-1 text-xs text-charcoal/70">
                    From <span className="font-semibold text-charcoal">{inq.fullName}</span>{' '}
                    &middot; {inq.email} &middot; {inq.phone}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {inq.message}
                  </p>
                  <p className="mt-3 text-xs text-charcoal/55">
                    Received {format(new Date(inq.createdAt), 'MMM d, yyyy · h:mm a')}
                  </p>
                </div>

                <div className="shrink-0">
                  <label
                    htmlFor={`inq-status-${inq.id}`}
                    className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-olive"
                  >
                    Inquiry Status
                  </label>
                  <select
                    id={`inq-status-${inq.id}`}
                    value={inq.status}
                    onChange={(e) => {
                      updateInquiryStatus(inq.id, e.target.value)
                      toast.success(`Inquiry marked as ${e.target.value}.`)
                    }}
                    className="mt-1.5 border border-beige bg-warm-white/60 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-beige bg-white px-6 py-16 text-center">
              <MessageSquare size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                No Buyer Inquiries Yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                When buyers request information on your approved listings, their
                inquiries will appear here.
              </p>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Property Listing"
        description={`Are you sure you want to permanently remove "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete Listing"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </section>
  )
}

export default SellerDashboardPage
