import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Check,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  Scale,
  Send,
} from 'lucide-react'
import Button from '../../components/common/Button'
import PropertyCard from '../../components/property/PropertyCard'
import { formatINRPrice } from '../../data/properties'
import { useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(10, 'Please enter a valid 10-digit phone number.')
    .max(16, 'Phone number is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a brief message (at least 10 characters).'),
})

const SPEC_LABELS = [
  { key: 'yearBuilt', label: 'Year Built' },
  { key: 'facing', label: 'Orientation / Facing' },
  { key: 'furnishing', label: 'Furnishing' },
  { key: 'floor', label: 'Level / Floor' },
  { key: 'parking', label: 'Parking' },
  { key: 'possession', label: 'Possession' },
]

const PropertyDetailContent = ({ property }) => {
  const { currentUser } = useAuth()
  const {
    publicProperties,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
    recordPropertyView,
    submitInquiry,
  } = useMarketplace()
  const { toast } = useToast()

  const gallery =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [property.image]

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [inquirySubmitted, setInquirySubmitted] = useState(false)

  const wishlisted = isWishlisted(property.id)
  const compared = isCompared(property.id)

  useEffect(() => {
    recordPropertyView(property.id)
  }, [property.id, recordPropertyView])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: currentUser?.name || '',
      email: currentUser?.email || '',
      phone: currentUser?.phone || '',
      message: `I would like to request more details and arrange a private viewing for ${property.title}.`,
    },
  })

  const similarProperties = useMemo(() => {
    const others = publicProperties.filter((item) => item.id !== property.id)
    const prioritized = [...others].sort((a, b) => {
      const aMatch =
        (a.propertyType === property.propertyType ? 2 : 0) +
        (a.listingType === property.listingType ? 1 : 0)
      const bMatch =
        (b.propertyType === property.propertyType ? 2 : 0) +
        (b.listingType === property.listingType ? 1 : 0)
      return bMatch - aMatch
    })
    return prioritized.slice(0, 3)
  }, [property, publicProperties])

  const onSubmitInquiry = (data) => {
    const res = submitInquiry({
      propertyId: property.id,
      ...data,
    })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    setInquirySubmitted(true)
    toast.success('Inquiry sent to the property owner.')
    reset({
      fullName: currentUser?.name || '',
      email: currentUser?.email || '',
      phone: currentUser?.phone || '',
      message: `I would like to request more details and arrange a private viewing for ${property.title}.`,
    })
  }

  const handleWishlist = () => {
    const added = toggleWishlist(property.id)
    toast.info(
      added
        ? `${property.title} saved to wishlist.`
        : `${property.title} removed from wishlist.`,
    )
  }

  const handleCompare = () => {
    const res = toggleCompare(property.id)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.info(
      res.added
        ? `${property.title} added to comparison.`
        : `${property.title} removed from comparison.`,
    )
  }

  const isPreviewOnly =
    property.approvalStatus !== 'approved' || property.availability !== 'available'

  return (
    <div className="bg-warm-white text-charcoal">
      {/* Top Breadcrumb / Back Link */}
      <div className="border-b border-beige bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4 lg:px-10">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/80 transition-colors hover:text-charcoal"
          >
            <ArrowLeft size={15} />
            <span>Back to Properties</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCompare}
              aria-pressed={compared}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                compared
                  ? 'border-muted-olive bg-muted-olive text-white'
                  : 'border-beige bg-warm-white/60 text-charcoal hover:border-charcoal'
              }`}
            >
              <Scale size={14} />
              <span>{compared ? 'In Comparison' : 'Compare'}</span>
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-pressed={wishlisted}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                wishlisted
                  ? 'border-charcoal bg-charcoal text-warm-white'
                  : 'border-beige bg-warm-white/60 text-charcoal hover:border-charcoal'
              }`}
            >
              <Heart size={14} className={wishlisted ? 'fill-current' : ''} />
              <span>{wishlisted ? 'Saved' : 'Save to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>

      {isPreviewOnly && (
        <div className="border-b border-beige bg-beige/40 px-6 py-3 text-center text-xs font-medium text-charcoal">
          Listing Preview Mode — Approval: <span className="uppercase">{property.approvalStatus}</span> &middot; Availability: <span className="uppercase">{property.availability}</span>
        </div>
      )}

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        {/* Property Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col justify-between gap-6 border-b border-beige pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-charcoal px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-warm-white">
                For {property.listingType}
              </span>
              {property.featured && (
                <span className="rounded-full bg-muted-olive px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white">
                  Featured
                </span>
              )}
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-olive">
                {property.propertyType}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              {property.title}
            </h1>

            <p className="mt-3 inline-flex items-center gap-2 text-sm text-charcoal/75 sm:text-base">
              <MapPin size={16} className="shrink-0 text-muted-olive" />
              <span>
                {property.location}, {property.city}
              </span>
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-olive">
              {property.listingType === 'Rent' ? 'Monthly Lease' : 'Asking Price'}
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              {formatINRPrice(property.price, property.listingType)}
            </p>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="mt-10">
          <div className="relative aspect-[16/9] max-h-[580px] w-full overflow-hidden rounded-2xl border border-beige bg-beige/30 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[activeImageIndex]}
                src={gallery[activeImageIndex]}
                alt={`${property.title} — view ${activeImageIndex + 1}`}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
            {gallery.map((imgUrl, idx) => {
              const isSelected = idx === activeImageIndex
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${property.title}`}
                  aria-pressed={isSelected}
                  className={`relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-charcoal opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${property.title} thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Two-Column Details & Inquiry Layout */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Specs, Description, Amenities, Location */}
          <div className="space-y-12 lg:col-span-7">
            {/* Key Metrics Bar */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-beige bg-white p-6 sm:grid-cols-4">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-olive">
                  <BedDouble size={15} />
                  <span>Bedrooms</span>
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                  {property.bedrooms}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-olive">
                  <Bath size={15} />
                  <span>Bathrooms</span>
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                  {property.bathrooms}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-olive">
                  <Maximize2 size={14} />
                  <span>Area</span>
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                  {property.areaSqFt.toLocaleString('en-IN')} sq ft
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-olive">
                  <Building2 size={15} />
                  <span>Type</span>
                </div>
                <p className="mt-2 font-serif text-lg font-semibold text-charcoal">
                  {property.propertyType}
                </p>
              </div>
            </div>

            {/* Detailed Description */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Architectural Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                {property.description}
              </p>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Property Specifications
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-beige bg-white p-6 sm:grid-cols-2">
                {SPEC_LABELS.map(({ key, label }) => (
                  <div
                    key={key}
                    className="flex items-center justify-between border-b border-beige/60 pb-3 last:border-b-0 sm:nth-last-2:border-b-0"
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-olive">
                      {label}
                    </span>
                    <span className="text-sm font-medium text-charcoal">
                      {property.specifications?.[key] || '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Amenities &amp; Features
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {property.amenities?.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-xl border border-beige bg-white px-4 py-3.5 text-sm text-charcoal/85"
                  >
                    <Check size={16} className="shrink-0 text-muted-olive" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Section */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Location &amp; Neighbourhood
              </h2>
              <div className="mt-5 rounded-2xl border border-beige bg-white p-6">
                <div className="flex items-start gap-3">
                  <MapPin size={19} className="mt-0.5 shrink-0 text-muted-olive" />
                  <div>
                    <p className="font-medium text-charcoal">
                      {property.location}, {property.city}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {property.locationHighlights}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Owner / Request Information Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-beige bg-white p-6 shadow-md sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Request Information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                Interested in {property.title}? Share your details below to register
                an inquiry for this residence.
              </p>

              {inquirySubmitted && (
                <div
                  role="status"
                  className="mt-5 border border-muted-olive/50 bg-warm-white p-4 text-sm text-charcoal"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-muted-olive"
                    />
                    <div>
                      <p className="font-semibold">Inquiry Sent to Seller</p>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                        Your inquiry has been saved and is now visible in your Buyer
                        Dashboard and the property owner’s inbox.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit(onSubmitInquiry)}
                noValidate
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    placeholder="Aarav Sharma"
                    {...register('fullName')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    placeholder="aarav@example.com"
                    {...register('email')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Phone Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    {...register('phone')}
                    className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    {...register('message')}
                    className="mt-1.5 w-full resize-none border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  className="w-full cursor-pointer"
                >
                  <Send size={16} />
                  <span>Request Information</span>
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        <section className="mt-24 border-t border-beige pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                Similar Properties
              </h2>
            </div>

            <Link
              to="/properties"
              className="text-sm font-medium text-charcoal transition-colors hover:text-muted-olive"
            >
              View All Properties
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {similarProperties.map((item, idx) => (
              <PropertyCard key={item.id} property={item} index={idx} />
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}

const PropertyDetailPage = () => {
  const { id } = useParams()
  const { properties } = useMarketplace()
  const property = properties.find((item) => item.id === id)

  if (!property) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-28 text-center">
        <h1 className="font-serif text-4xl font-semibold text-charcoal">
          Property Not Found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-charcoal/75">
          The residence you are looking for may have been removed or the link is
          incorrect.
        </p>
        <div className="mt-8">
          <Link to="/properties">
            <Button variant="primary" size="medium" className="cursor-pointer">
              <ArrowLeft size={16} />
              <span>Back to Properties</span>
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  return <PropertyDetailContent key={property.id} property={property} />
}

export default PropertyDetailPage
