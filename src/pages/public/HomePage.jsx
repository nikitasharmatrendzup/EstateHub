import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  FileCheck2,
  Home,
  IndianRupee,
  Landmark,
  MapPin,
  MessageSquare,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import Button from '../../components/common/Button'
import HorizontalGallery from '../../components/common/HorizontalGallery'
import {
  AnimatedCounter,
  ClipRevealImage,
  ParallaxImage,
  ScrollProgressBar,
} from '../../components/common/MotionPrimitives'
import PropertyCard from '../../components/property/PropertyCard'
import { formatINRPrice } from '../../data/properties'
import { useMarketplace } from '../../context/MarketplaceContext'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'

const EDITORIAL_IMAGE =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80'

const LOCATIONS = ['New Delhi', 'Gurgaon', 'Noida', 'Mumbai', 'Bangalore', 'Pune']

const PROPERTY_TYPE_OPTIONS = [
  'Apartment',
  'Villa',
  'Penthouse',
  'Independent House',
]

const MIN_PRICE_OPTIONS = [
  { label: 'Any Min', value: '' },
  { label: '₹1 Lakh', value: '100000' },
  { label: '₹2.5 Lakh', value: '250000' },
  { label: '₹50 Lakh', value: '5000000' },
  { label: '₹1 Cr', value: '10000000' },
  { label: '₹5 Cr', value: '50000000' },
  { label: '₹10 Cr', value: '100000000' },
]

const MAX_PRICE_OPTIONS = [
  { label: 'Any Max', value: '' },
  { label: '₹2 Lakh', value: '200000' },
  { label: '₹5 Lakh', value: '500000' },
  { label: '₹2 Cr', value: '20000000' },
  { label: '₹5 Cr', value: '50000000' },
  { label: '₹10 Cr', value: '100000000' },
  { label: '₹20 Cr', value: '200000000' },
]

const PROPERTY_TYPES_SHOWCASE = [
  {
    title: 'Apartments',
    queryValue: 'Apartment',
    description: 'Skyline residences with thoughtful spatial proportions and natural light.',
    icon: Building2,
  },
  {
    title: 'Villas',
    queryValue: 'Villa',
    description: 'Private landscaped sanctuaries designed for calm indoor-outdoor living.',
    icon: Home,
  },
  {
    title: 'Penthouses',
    queryValue: 'Penthouse',
    description: 'Elevated top-floor retreats offering panoramic city and horizon views.',
    icon: Building,
  },
  {
    title: 'Independent Houses',
    queryValue: 'Independent House',
    description: 'Bespoke standalone homes in established architectural neighbourhoods.',
    icon: Landmark,
  },
]

const FEATURED_LOCATIONS = [
  {
    city: 'New Delhi',
    tagline: 'Tree-lined avenues & courtyard estates',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Mumbai',
    tagline: 'Sea-facing ateliers & coastal towers',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Bangalore',
    tagline: 'Canopy-shaded villas & garden homes',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Gurgaon',
    tagline: 'Golf-course penthouses & skyline residences',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Pune',
    tagline: 'Pavilion residences in quiet enclaves',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Noida',
    tagline: 'Park-facing residences with modern proportions',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
]

const WHY_ESTATEHUB = [
  {
    title: 'Verified Listings',
    description:
      'Every property undergoes structured review for accurate specifications and photography before appearing publicly.',
    icon: ShieldCheck,
  },
  {
    title: 'Curated Properties',
    description:
      'We focus on architectural quality, natural light, and enduring neighbourhood value over unvetted volume.',
    icon: Compass,
  },
  {
    title: 'Transparent Information',
    description:
      'Clear area measurements, honest pricing in INR, and complete structural specifications upfront.',
    icon: FileCheck2,
  },
  {
    title: 'Personalised Assistance',
    description:
      'Dedicated advisory support from your initial shortlist through private viewings and final handover.',
    icon: Users,
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Discover Properties',
    description:
      'Filter curated residences across India’s premier cities by architecture, budget, and lifestyle.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Explore Details',
    description:
      'Compare floor area metrics, high-resolution galleries, amenities, and neighbourhood context.',
    icon: Eye,
  },
  {
    step: '03',
    title: 'Connect with Owners',
    description:
      'Reach verified property owners directly to schedule a private viewing and move forward.',
    icon: MessageSquare,
  },
]

const CLIENT_STORIES = [
  {
    quote:
      'The side-by-side comparison and transparent INR breakdown made shortlisting three residences in South Delhi effortless.',
    author: 'Raghav & Meera Nair',
    context: 'Homebuyers · New Delhi',
  },
  {
    quote:
      'Presenting our Indiranagar villa on EstateHub brought thoughtful inquiries from serious buyers within days.',
    author: 'Siddharth Rao',
    context: 'Property Owner · Bangalore',
  },
  {
    quote:
      'Every listing feels calm, architectural, and uncluttered—finally a property marketplace that respects your time.',
    author: 'Nandini Kulkarni',
    context: 'Architect & Buyer · Pune',
  },
]

const HomePage = () => {
  const navigate = useNavigate()
  const { publicProperties } = useMarketplace()

  const featuredList = useMemo(
    () =>
      [...publicProperties]
        .sort((a, b) => Number(b.featured) - Number(a.featured))
        .slice(0, 6),
    [publicProperties],
  )

  const spotlightProperty = featuredList[0] || null

  const [filters, setFilters] = useState({
    location: '',
    type: '',
    listingType: 'Buy',
    minPrice: '',
    maxPrice: '',
  })

  const handleFilterChange = (field) => (event) => {
    setFilters((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()

    if (filters.location) params.set('location', filters.location)
    if (filters.type) params.set('type', filters.type)
    if (filters.listingType && filters.listingType !== 'All') {
      params.set('listingType', filters.listingType)
    }
    if (filters.minPrice) params.set('minPrice', filters.minPrice)
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice)

    const queryString = params.toString()
    navigate(queryString ? `/properties?${queryString}` : '/properties')
  }

  return (
    <div className="bg-warm-white text-charcoal">
      <ScrollProgressBar />

      {/* 1. Architectural Hero Section */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="relative flex min-h-[82vh] w-full items-center">
          <ParallaxImage
            src={HERO_IMAGE}
            alt="Contemporary architectural residence with warm evening lighting"
            className="absolute inset-0 h-full w-full"
            offset={45}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/30" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-12 px-6 pt-24 pb-36 lg:grid-cols-12 lg:px-10 lg:py-36">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find a Place That Feels Like Home.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-warm-white/85 sm:text-lg">
                Discover architecturally distinguished residences, serene villas, and
                contemporary apartments curated for buying and living across India’s
                finest neighbourhoods.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link to="/properties?listingType=Buy">
                  <Button variant="light" size="large">
                    <span>Explore Properties</span>
                    <ArrowRight size={18} />
                  </Button>
                </Link>

                <Link to="/contact?subject=list-property">
                  <Button
                    variant="outline"
                    size="large"
                    className="border-white/50 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-charcoal"
                  >
                    List Your Property
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Desktop Featured Residence Spotlight */}
            {spotlightProperty && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
                className="hidden lg:col-span-5 lg:block"
              >
                <Link
                  to={`/properties/${spotlightProperty.id}`}
                  className="group block overflow-hidden rounded-2xl border border-white/20 bg-charcoal/80 p-4 text-warm-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-charcoal/90"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={spotlightProperty.image}
                      alt={spotlightProperty.title}
                      className="h-24 w-28 shrink-0 rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-beige">
                        <Sparkles size={11} />
                        <span>Featured Residence</span>
                      </span>
                      <h2 className="mt-1 truncate font-serif text-lg font-semibold text-white">
                        {spotlightProperty.title}
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-warm-white/70">
                        {spotlightProperty.location}, {spotlightProperty.city}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-serif text-base font-semibold text-beige">
                          {formatINRPrice(
                            spotlightProperty.price,
                            spotlightProperty.listingType,
                          )}
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-warm-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Elevated Property Search Panel */}
      <section className="relative z-20 mx-auto -mt-16 max-w-6xl px-6 lg:px-10">
        <motion.form
          onSubmit={handleSearchSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          className="rounded-2xl border border-beige/90 bg-white p-6 shadow-2xl sm:p-8"
          aria-label="Search properties"
        >
          {/* Buy / Rent Segmented Switch */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-beige/70 pb-5">
            <div
              className="inline-flex rounded-full border border-beige bg-warm-white/70 p-1"
              role="group"
              aria-label="Listing purpose"
            >
              {[
                { label: 'Buy', value: 'Buy' },
                { label: 'Rent', value: 'Rent' },
                { label: 'All Listings', value: 'All' },
              ].map((opt) => {
                const active = filters.listingType === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, listingType: opt.value }))
                    }
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                      active
                        ? 'bg-charcoal text-warm-white shadow-xs'
                        : 'text-charcoal/70 hover:text-charcoal'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            <p className="text-xs text-charcoal/65">
              {publicProperties.length} verified residences available now
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
            {/* Location */}
            <div>
              <label
                htmlFor="search-location"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-olive"
              >
                <MapPin size={12} />
                <span>Location</span>
              </label>
              <select
                id="search-location"
                value={filters.location}
                onChange={handleFilterChange('location')}
                className="mt-2 w-full rounded-xl border border-beige bg-warm-white/50 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="">All Locations</option>
                {LOCATIONS.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label
                htmlFor="search-type"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-olive"
              >
                <Building2 size={12} />
                <span>Property Type</span>
              </label>
              <select
                id="search-type"
                value={filters.type}
                onChange={handleFilterChange('type')}
                className="mt-2 w-full rounded-xl border border-beige bg-warm-white/50 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="">All Types</option>
                {PROPERTY_TYPE_OPTIONS.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Minimum Price */}
            <div>
              <label
                htmlFor="search-min-price"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-olive"
              >
                <IndianRupee size={12} />
                <span>Min Price</span>
              </label>
              <select
                id="search-min-price"
                value={filters.minPrice}
                onChange={handleFilterChange('minPrice')}
                className="mt-2 w-full rounded-xl border border-beige bg-warm-white/50 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                {MIN_PRICE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Maximum Price */}
            <div>
              <label
                htmlFor="search-max-price"
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-olive"
              >
                <IndianRupee size={12} />
                <span>Max Price</span>
              </label>
              <select
                id="search-max-price"
                value={filters.maxPrice}
                onChange={handleFilterChange('maxPrice')}
                className="mt-2 w-full rounded-xl border border-beige bg-warm-white/50 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                {MAX_PRICE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <div>
              <Button type="submit" variant="primary" size="medium" className="w-full py-3.5">
                <Search size={16} />
                <span>Search Properties</span>
              </Button>
            </div>
          </div>
        </motion.form>
      </section>

      {/* 3. Animated Marketplace Metrics Band */}
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-beige/80 bg-white p-6 sm:p-8 lg:grid-cols-4">
          {[
            { num: publicProperties.length, suffix: '+', label: 'Verified Residences' },
            { num: 6, suffix: '', label: 'Premier Indian Cities' },
            { num: 4, suffix: '', label: 'Architectural Typologies' },
            { num: 100, suffix: '%', label: 'Transparent INR Pricing' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="border-beige/60 px-4 py-2 sm:border-r sm:last:border-r-0"
            >
              <p className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                <AnimatedCounter value={stat.num} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-olive">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Featured Properties Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-beige pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Exceptional Places, Selected for You
            </h2>
            <p className="mt-3 max-w-xl text-sm text-charcoal/70 sm:text-base">
              Handpicked residences distinguished by natural light, architectural
              proportion, and enduring neighbourhood character.
            </p>
          </div>

          <Link
            to="/properties"
            className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            <span>View All Properties</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredList.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </section>

      {/* 5. Explore by Property Type */}
      <section className="border-y border-beige bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Explore by Property Type
            </h2>
            <p className="mt-3 text-sm text-charcoal/70 sm:text-base">
              Browse residences by architectural typology—from skyline apartments to
              standalone courtyard homes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROPERTY_TYPES_SHOWCASE.map(
              ({ title, queryValue, description, icon: Icon }, idx) => {
                const count = publicProperties.filter(
                  (p) => p.propertyType === queryValue,
                ).length
                return (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <Link
                      to={`/properties?type=${encodeURIComponent(queryValue)}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-beige bg-warm-white/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-charcoal hover:bg-warm-white hover:shadow-lg"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-beige bg-white text-charcoal transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-warm-white">
                            <Icon size={22} />
                          </div>
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-muted-olive border border-beige">
                            {count} {count === 1 ? 'listing' : 'listings'}
                          </span>
                        </div>

                        <h3 className="mt-6 font-serif text-2xl font-semibold text-charcoal">
                          {title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                          {description}
                        </p>
                      </div>

                      <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive transition-colors group-hover:text-charcoal">
                        <span>Browse {title}</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  </motion.div>
                )
              },
            )}
          </div>
        </div>
      </section>

      {/* 6. Featured Locations — Interactive Horizontal Scroller */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <HorizontalGallery
          title="Featured Locations Across India"
          subtitle="Drag or use the arrows to explore curated residential enclaves across six metropolitan markets."
          actionSlot={
            <Link
              to="/properties"
              className="mr-2 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-muted-olive"
            >
              <span>All Cities</span>
              <ArrowRight size={15} />
            </Link>
          }
        >
          {FEATURED_LOCATIONS.map(({ city, tagline, image }) => {
            const count = publicProperties.filter((p) => p.city === city).length
            return (
              <div
                key={city}
                className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
              >
                <Link
                  to={`/properties?location=${encodeURIComponent(city)}`}
                  draggable={false}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-beige"
                >
                  <img
                    src={image}
                    alt={`Architectural residences in ${city}`}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between text-warm-white">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-white">
                        {city}
                      </h3>
                      <p className="mt-1 text-xs text-warm-white/80">{tagline}</p>
                    </div>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {count} {count === 1 ? 'home' : 'homes'}
                    </span>
                  </div>
                </Link>
              </div>
            )
          })}
        </HorizontalGallery>
      </section>

      {/* 7. Buying & Selling Benefits */}
      <section className="bg-charcoal py-24 text-warm-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              Designed for Decisive Buyers and Discerning Sellers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-warm-white/75 sm:text-base">
              Property acquisition and sale sit at the centre of EstateHub—giving both
              sides clarity, speed, and architectural presentation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-beige">
                <Home size={22} />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                For Homebuyers
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-warm-white/80">
                {[
                  'Filter verified residences by city, typology, bedrooms, and INR budget',
                  'Compare up to three homes side by side on price per sq ft and specs',
                  'Save wishlists and track every submitted owner inquiry in your workspace',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-muted-olive"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link to="/properties?listingType=Buy">
                  <Button variant="light" size="medium">
                    <span>Browse Homes for Sale</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-beige">
                <Building2 size={22} />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                For Property Sellers
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-warm-white/80">
                {[
                  'Publish listings with multi-image galleries, specs, and live card previews',
                  'Track Admin review approval and update Sold or Rented status anytime',
                  'Manage buyer inquiries from your Seller Dashboard inbox with status updates',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-muted-olive"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link to="/register">
                  <Button
                    variant="outline"
                    size="medium"
                    className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-charcoal"
                  >
                    <span>Start Listing Properties</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Choose EstateHub */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Why Choose EstateHub
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              We pair architectural discernment with transparent property data so every
              buyer, renter, and homeowner moves forward with clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {WHY_ESTATEHUB.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-beige bg-white p-8 transition-all duration-300 hover:border-charcoal hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-warm-white text-muted-olive">
                  <Icon size={21} />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. How It Works */}
      <section className="border-y border-beige bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-3 max-w-xl text-sm text-charcoal/70 sm:text-base">
                Three structured steps from discovering your shortlist to arranging a
                private viewing.
              </p>
            </div>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-muted-olive"
            >
              <span>Full Buyer &amp; Seller Guide</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOW_IT_WORKS.map(({ step, title, description, icon: Icon }) => (
              <div
                key={step}
                className="rounded-2xl border border-beige bg-warm-white/60 p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl font-semibold text-beige">
                    {step}
                  </span>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-muted-olive border border-beige">
                    <Icon size={19} />
                  </div>
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Editorial Showcase & Client Perspectives */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ClipRevealImage
              src={EDITORIAL_IMAGE}
              alt="Minimalist architectural living room bathed in natural daylight"
              className="aspect-[16/10] rounded-2xl border border-beige shadow-md"
            />
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Spaces Crafted for Quiet Luxury and Enduring Value
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75">
              Great architecture shapes how we experience every morning. From sunlit
              courtyards in New Delhi to sea-facing residences in Mumbai, EstateHub
              curates homes defined by proportion, craft, and natural materials.
            </p>
            <div className="mt-8">
              <Link to="/properties">
                <Button variant="primary" size="medium">
                  <span>Explore Properties</span>
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Client Stories Carousel */}
        <div className="mt-20 border-t border-beige pt-16">
          <HorizontalGallery
            title="Perspectives From Our Community"
            subtitle="Reflections from buyers, architects, and homeowners using EstateHub."
          >
            {CLIENT_STORIES.map((story) => (
              <div
                key={story.author}
                className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-beige bg-white p-8 sm:w-[48%] lg:w-[31.8%]"
              >
                <div>
                  <Quote size={22} className="text-muted-olive" />
                  <p className="mt-5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                    “{story.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-beige/70 pt-4">
                  <p className="font-serif text-base font-semibold text-charcoal">
                    {story.author}
                  </p>
                  <p className="text-xs text-muted-olive">{story.context}</p>
                </div>
              </div>
            ))}
          </HorizontalGallery>
        </div>
      </section>

      {/* 11. Final Call to Action */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="rounded-3xl border border-beige bg-beige/45 px-6 py-16 text-center sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Present Your Property to Discerning Buyers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Partner with EstateHub to showcase your residence with editorial
            presentation, verified buyer inquiries, and dedicated listing support.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact?subject=list-property">
              <Button variant="primary" size="large">
                <span>List Your Property</span>
                <ArrowUpRight size={18} />
              </Button>
            </Link>
            <Link to="/properties">
              <Button variant="outline" size="large">
                Browse Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
