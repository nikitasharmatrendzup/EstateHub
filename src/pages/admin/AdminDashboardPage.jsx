import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import {
  BarChart3,
  Building2,
  Check,
  Clock,
  Eye,
  MessageSquare,
  Search,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatINRPrice } from '../../data/properties'
import { useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'

const APPROVAL_BADGES = {
  approved: 'bg-muted-olive text-white',
  pending: 'bg-beige text-charcoal',
  rejected: 'bg-red-700 text-white',
}

const AdminDashboardPage = () => {
  const { users, deleteUser } = useAuth()
  const {
    properties,
    inquiries,
    setPropertyApproval,
    setPropertyAvailability,
    togglePropertyFeatured,
    deleteProperty,
    updateInquiryStatus,
  } = useMarketplace()
  const { toast } = useToast()

  const [activeTab, setActiveTab] = useState('pending')
  const [propQuery, setPropQuery] = useState('')
  const [propApprovalFilter, setPropApprovalFilter] = useState('All')
  const [propAvailFilter, setPropAvailFilter] = useState('All')
  const [userQuery, setUserQuery] = useState('')
  const [userRoleFilter, setUserRoleFilter] = useState('All')
  const [inqQuery, setInqQuery] = useState('')
  const [inqStatusFilter, setInqStatusFilter] = useState('All')

  const [confirmState, setConfirmState] = useState({
    open: false,
    type: null,
    target: null,
  })

  const stats = useMemo(() => {
    const active = properties.filter(
      (p) => p.approvalStatus === 'approved' && p.availability === 'available',
    ).length
    const pending = properties.filter(
      (p) => p.approvalStatus === 'pending',
    ).length
    const closed = properties.filter(
      (p) => p.availability === 'sold' || p.availability === 'rented',
    ).length
    const buyCount = properties.filter((p) => p.listingType === 'Buy').length
    const rentCount = properties.filter((p) => p.listingType === 'Rent').length

    const byCityMap = properties.reduce((acc, p) => {
      acc[p.city] = (acc[p.city] || 0) + 1
      return acc
    }, {})

    const byCity = Object.entries(byCityMap).sort((a, b) => b[1] - a[1])

    return {
      totalUsers: users.length,
      totalProperties: properties.length,
      active,
      pending,
      closed,
      buyCount,
      rentCount,
      byCity,
    }
  }, [users, properties])

  const pendingProperties = useMemo(
    () => properties.filter((p) => p.approvalStatus === 'pending'),
    [properties],
  )

  const filteredProperties = useMemo(() => {
    const q = propQuery.trim().toLowerCase()
    return properties.filter((p) => {
      if (q) {
        const hay = `${p.title} ${p.location} ${p.city} ${p.sellerName || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (propApprovalFilter !== 'All' && p.approvalStatus !== propApprovalFilter) {
        return false
      }
      if (propAvailFilter !== 'All' && p.availability !== propAvailFilter) {
        return false
      }
      return true
    })
  }, [properties, propQuery, propApprovalFilter, propAvailFilter])

  const filteredUsers = useMemo(() => {
    const q = userQuery.trim().toLowerCase()
    return users.filter((u) => {
      if (q) {
        const hay = `${u.name} ${u.email} ${u.city || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (userRoleFilter !== 'All' && u.role !== userRoleFilter) {
        return false
      }
      return true
    })
  }, [users, userQuery, userRoleFilter])

  const filteredInquiries = useMemo(() => {
    const q = inqQuery.trim().toLowerCase()
    return inquiries.filter((inq) => {
      if (q) {
        const hay = `${inq.propertyTitle} ${inq.fullName} ${inq.email} ${inq.message}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (inqStatusFilter !== 'All' && inq.status !== inqStatusFilter) {
        return false
      }
      return true
    })
  }, [inquiries, inqQuery, inqStatusFilter])

  const handleConfirmAction = () => {
    if (confirmState.type === 'property' && confirmState.target) {
      deleteProperty(confirmState.target.id)
      toast.success(`Listing "${confirmState.target.title}" deleted.`)
    } else if (confirmState.type === 'user' && confirmState.target) {
      const res = deleteUser(confirmState.target.id)
      if (!res.ok) {
        toast.error(res.error)
      } else {
        toast.success(`User "${confirmState.target.name}" removed.`)
      }
    }
    setConfirmState({ open: false, type: null, target: null })
  }

  const tabs = [
    { id: 'pending', label: `Pending Approvals (${stats.pending})`, icon: Clock },
    { id: 'properties', label: `All Properties (${stats.totalProperties})`, icon: Building2 },
    { id: 'users', label: `Users (${stats.totalUsers})`, icon: Users },
    { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: MessageSquare },
  ]

  const maxCityCount = Math.max(...stats.byCity.map(([, c]) => c), 1)

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-beige pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Admin Marketplace Console
          </h1>
          <p className="mt-2 text-sm text-charcoal/75 sm:text-base">
            Review property submissions, oversee active and sold listings, manage
            marketplace accounts, and monitor buyer inquiries.
          </p>
        </div>

        <Link to="/properties">
          <Button variant="secondary" size="small" className="cursor-pointer">
            View Public Marketplace
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Total Users
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {stats.totalUsers}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Total Properties
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {stats.totalProperties}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Active Public
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {stats.active}
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Pending Review
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {stats.pending}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-beige bg-white p-6 shadow-xs lg:col-span-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Sold / Rented
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-charcoal">
            {stats.closed}
          </p>
        </div>
      </div>

      {/* Charts & Breakdown */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-muted-olive" />
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Portfolio Distribution by City
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {stats.byCity.map(([city, count]) => (
              <div key={city}>
                <div className="flex justify-between text-xs font-medium text-charcoal">
                  <span>{city}</span>
                  <span>{count}</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full bg-warm-white">
                  <div
                    className="h-full bg-charcoal transition-all duration-500"
                    style={{ width: `${(count / maxCityCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-beige bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="font-serif text-xl font-semibold text-charcoal">
            Marketplace Mix
          </h2>
          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-medium text-charcoal">
                <span>For Sale (Buy)</span>
                <span>{stats.buyCount} listings</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full bg-warm-white">
                <div
                  className="h-full bg-muted-olive transition-all duration-500"
                  style={{
                    width: `${
                      stats.totalProperties
                        ? (stats.buyCount / stats.totalProperties) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-charcoal">
                <span>For Rent</span>
                <span>{stats.rentCount} listings</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full bg-warm-white">
                <div
                  className="h-full bg-beige transition-all duration-500"
                  style={{
                    width: `${
                      stats.totalProperties
                        ? (stats.rentCount / stats.totalProperties) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-beige pt-5 text-center">
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">
                  {properties.filter((p) => p.approvalStatus === 'approved').length}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted-olive">
                  Approved
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">
                  {stats.pending}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted-olive">
                  Pending
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">
                  {properties.filter((p) => p.approvalStatus === 'rejected').length}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted-olive">
                  Rejected
                </p>
              </div>
            </div>
          </div>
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

      {/* Tab 1: Pending Approvals */}
      {activeTab === 'pending' && (
        <div className="mt-8 space-y-4">
          {pendingProperties.length > 0 ? (
            pendingProperties.map((property) => (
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
                    <span className="bg-beige px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      Pending Review
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                      {property.title}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/70">
                      {property.location}, {property.city} &middot; Submitted by{' '}
                      {property.sellerName || 'Seller'}
                    </p>
                    <p className="mt-2 font-serif text-lg font-medium text-charcoal">
                      {formatINRPrice(property.price, property.listingType)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link to={`/properties/${property.id}`}>
                    <Button variant="outline" size="small" className="cursor-pointer">
                      <Eye size={14} />
                      <span>Inspect</span>
                    </Button>
                  </Link>
                  <Button
                    variant="primary"
                    size="small"
                    onClick={() => {
                      setPropertyApproval(property.id, 'approved')
                      toast.success(`"${property.title}" approved and published.`)
                    }}
                    className="cursor-pointer"
                  >
                    <Check size={14} />
                    <span>Approve</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => {
                      setPropertyApproval(property.id, 'rejected')
                      toast.info(`"${property.title}" rejected.`)
                    }}
                    className="cursor-pointer border-red-200 text-red-700 hover:border-red-700"
                  >
                    <X size={14} />
                    <span>Reject</span>
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="border border-beige bg-white px-6 py-16 text-center">
              <Check size={28} className="mx-auto text-muted-olive" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                No Pending Submissions
              </h2>
              <p className="mt-2 text-sm text-charcoal/70">
                All seller property submissions have been reviewed.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: All Properties Management */}
      {activeTab === 'properties' && (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-4 border border-beige bg-white p-5 sm:grid-cols-3">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-olive"
              />
              <input
                type="text"
                value={propQuery}
                onChange={(e) => setPropQuery(e.target.value)}
                placeholder="Search title, city, seller..."
                className="w-full border border-beige bg-warm-white/40 py-2.5 pr-3 pl-10 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>

            <select
              value={propApprovalFilter}
              onChange={(e) => setPropApprovalFilter(e.target.value)}
              aria-label="Filter by approval status"
              className="border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="All">All Approval Statuses</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={propAvailFilter}
              onChange={(e) => setPropAvailFilter(e.target.value)}
              aria-label="Filter by availability"
              className="border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="All">All Availability</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-beige bg-white p-5 shadow-xs lg:flex-row lg:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-20 w-28 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          APPROVAL_BADGES[property.approvalStatus] ||
                          APPROVAL_BADGES.pending
                        }`}
                      >
                        {property.approvalStatus}
                      </span>
                      <span className="border border-beige bg-warm-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        {property.availability}
                      </span>
                    </div>
                    <Link
                      to={`/properties/${property.id}`}
                      className="mt-1.5 block font-serif text-lg font-semibold text-charcoal hover:text-muted-olive"
                    >
                      {property.title}
                    </Link>
                    <p className="text-xs text-charcoal/70">
                      {property.city} &middot;{' '}
                      {formatINRPrice(property.price, property.listingType)} &middot;{' '}
                      {property.sellerName || 'Seller'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      togglePropertyFeatured(property.id)
                      toast.info(
                        property.featured
                          ? 'Removed from Featured.'
                          : 'Marked as Featured.',
                      )
                    }}
                    title="Toggle Featured"
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-2 text-xs font-medium ${
                      property.featured
                        ? 'border-charcoal bg-charcoal text-warm-white'
                        : 'border-beige bg-white text-charcoal hover:border-charcoal'
                    }`}
                  >
                    <Star
                      size={13}
                      className={property.featured ? 'fill-current' : ''}
                    />
                    <span>Featured</span>
                  </button>

                  <select
                    aria-label={`Approval for ${property.title}`}
                    value={property.approvalStatus}
                    onChange={(e) => {
                      setPropertyApproval(property.id, e.target.value)
                      toast.success(`Approval set to ${e.target.value}.`)
                    }}
                    className="border border-beige bg-warm-white/60 px-2.5 py-2 text-xs uppercase text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <select
                    aria-label={`Availability for ${property.title}`}
                    value={property.availability}
                    onChange={(e) => {
                      setPropertyAvailability(property.id, e.target.value)
                      toast.info(`Availability set to ${e.target.value}.`)
                    }}
                    className="border border-beige bg-warm-white/60 px-2.5 py-2 text-xs uppercase text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                    <option value="rented">Rented</option>
                    <option value="inactive">Inactive</option>
                  </select>

                  <Button
                    variant="outline"
                    size="small"
                    onClick={() =>
                      setConfirmState({
                        open: true,
                        type: 'property',
                        target: property,
                      })
                    }
                    className="cursor-pointer border-red-200 text-red-700 hover:border-red-700"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Users Management */}
      {activeTab === 'users' && (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-4 border border-beige bg-white p-5 sm:grid-cols-2">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-olive"
              />
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Search users by name, email, city..."
                className="w-full border border-beige bg-warm-white/40 py-2.5 pr-3 pl-10 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>

            <select
              value={userRoleFilter}
              onChange={(e) => setUserRoleFilter(e.target.value)}
              aria-label="Filter by role"
              className="border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="All">All Roles</option>
              <option value="buyer">Buyers</option>
              <option value="seller">Sellers</option>
              <option value="admin">Admins</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-beige bg-white shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-beige bg-warm-white/60 text-xs font-semibold uppercase tracking-[0.14em] text-muted-olive">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">City</th>
                  <th className="p-4">Joined</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige/70">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-warm-white/30">
                    <td className="p-4 font-medium text-charcoal">{user.name}</td>
                    <td className="p-4 text-charcoal/75">{user.email}</td>
                    <td className="p-4">
                      <span className="bg-warm-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal border border-beige">
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4 text-charcoal/75">{user.city || '—'}</td>
                    <td className="p-4 text-charcoal/65">
                      {user.createdAt
                        ? format(new Date(user.createdAt), 'MMM d, yyyy')
                        : '—'}
                    </td>
                    <td className="p-4 text-right">
                      {user.role !== 'admin' ? (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmState({
                              open: true,
                              type: 'user',
                              target: user,
                            })
                          }
                          aria-label={`Remove ${user.name}`}
                          className="cursor-pointer text-xs font-semibold text-red-700 hover:underline"
                        >
                          Remove
                        </button>
                      ) : (
                        <span className="text-xs text-charcoal/45">Protected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Inquiries Overview */}
      {activeTab === 'inquiries' && (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-4 border border-beige bg-white p-5 sm:grid-cols-2">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-olive"
              />
              <input
                type="text"
                value={inqQuery}
                onChange={(e) => setInqQuery(e.target.value)}
                placeholder="Search inquiries by property, buyer, message..."
                className="w-full border border-beige bg-warm-white/40 py-2.5 pr-3 pl-10 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>

            <select
              value={inqStatusFilter}
              onChange={(e) => setInqStatusFilter(e.target.value)}
              aria-label="Filter by inquiry status"
              className="border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="scheduled">Scheduled</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredInquiries.map((inq) => (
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
                    Buyer: <span className="font-semibold text-charcoal">{inq.fullName}</span>{' '}
                    &middot; {inq.email} &middot; {inq.phone}
                  </p>
                  <p className="mt-3 text-sm text-charcoal/80">{inq.message}</p>
                  <p className="mt-2 text-xs text-charcoal/55">
                    {format(new Date(inq.createdAt), 'MMM d, yyyy · h:mm a')}
                  </p>
                </div>

                <select
                  aria-label={`Status for inquiry ${inq.id}`}
                  value={inq.status}
                  onChange={(e) => {
                    updateInquiryStatus(inq.id, e.target.value)
                    toast.success(`Inquiry status updated to ${e.target.value}.`)
                  }}
                  className="shrink-0 border border-beige bg-warm-white/60 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal focus:border-charcoal focus:outline-none"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmState.open}
        title={
          confirmState.type === 'property'
            ? 'Delete Property Listing'
            : 'Remove User Account'
        }
        description={
          confirmState.type === 'property'
            ? `Permanently delete "${confirmState.target?.title}" from the marketplace?`
            : `Remove "${confirmState.target?.name}" (${confirmState.target?.email}) from EstateHub?`
        }
        confirmLabel="Confirm"
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmState({ open: false, type: null, target: null })}
      />
    </section>
  )
}

export default AdminDashboardPage
