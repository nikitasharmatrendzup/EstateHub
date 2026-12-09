import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import Button from '../../components/common/Button'
import PropertyCard from '../../components/property/PropertyCard'
import { useMarketplace } from '../../context/MarketplaceContext'

const CITIES = ['New Delhi', 'Gurgaon', 'Noida', 'Mumbai', 'Bangalore', 'Pune']

const PROPERTY_TYPES = [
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

const BEDROOM_OPTIONS = [
  { label: 'Any Beds', value: '' },
  { label: '2+ Beds', value: '2' },
  { label: '3+ Beds', value: '3' },
  { label: '4+ Beds', value: '4' },
  { label: '5+ Beds', value: '5' },
]

const FURNISHING_OPTIONS = [
  'Fully Furnished',
  'Semi-Furnished',
  'Unfurnished',
]

const CATEGORY_MAP = {
  villa: 'Villa',
  apartment: 'Apartment',
  penthouse: 'Penthouse',
  'independent-house': 'Independent House',
}

const parseInitialFilters = (searchParams) => {
  const rawType = searchParams.get('type') || ''
  const rawCategory = searchParams.get('category') || ''
  const rawListingType = searchParams.get('listingType') || ''

  let listingType = rawListingType
  let propertyType = ''

  if (rawType.toLowerCase() === 'buy') {
    listingType = 'Buy'
  } else if (rawType.toLowerCase() === 'rent') {
    listingType = 'Rent'
  } else if (rawType) {
    propertyType = rawType
  }

  if (!propertyType && rawCategory) {
    propertyType = CATEGORY_MAP[rawCategory.toLowerCase()] || ''
  }

  return {
    q: searchParams.get('q') || '',
    listingType: listingType || 'All',
    location: searchParams.get('location') || '',
    type: propertyType,
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    minArea: searchParams.get('minArea') || '',
    furnishing: searchParams.get('furnishing') || '',
    featuredOnly: searchParams.get('featured') === 'true',
    sort: searchParams.get('sort') || 'newest',
  }
}

const DEFAULT_FILTERS = {
  q: '',
  listingType: 'All',
  location: '',
  type: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  minArea: '',
  furnishing: '',
  featuredOnly: false,
  sort: 'newest',
}

const PropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const { publicProperties } = useMarketplace()

  const filters = useMemo(() => parseInitialFilters(searchParams), [searchParams])

  const updateFilters = (patch) => {
    const next = { ...filters, ...patch }
    const params = new URLSearchParams()

    if (next.q.trim()) params.set('q', next.q.trim())
    if (next.listingType && next.listingType !== 'All') {
      params.set('listingType', next.listingType)
    }
    if (next.location) params.set('location', next.location)
    if (next.type) params.set('type', next.type)
    if (next.minPrice) params.set('minPrice', next.minPrice)
    if (next.maxPrice) params.set('maxPrice', next.maxPrice)
    if (next.bedrooms) params.set('bedrooms', next.bedrooms)
    if (next.minArea) params.set('minArea', next.minArea)
    if (next.furnishing) params.set('furnishing', next.furnishing)
    if (next.featuredOnly) params.set('featured', 'true')
    if (next.sort && next.sort !== 'newest') params.set('sort', next.sort)

    setSearchParams(params, { replace: true })
  }

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const hasActiveFilters =
    filters.q !== DEFAULT_FILTERS.q ||
    filters.listingType !== DEFAULT_FILTERS.listingType ||
    filters.location !== DEFAULT_FILTERS.location ||
    filters.type !== DEFAULT_FILTERS.type ||
    filters.minPrice !== DEFAULT_FILTERS.minPrice ||
    filters.maxPrice !== DEFAULT_FILTERS.maxPrice ||
    filters.bedrooms !== DEFAULT_FILTERS.bedrooms ||
    filters.minArea !== DEFAULT_FILTERS.minArea ||
    filters.furnishing !== DEFAULT_FILTERS.furnishing ||
    filters.featuredOnly

  const filteredProperties = useMemo(() => {
    const query = filters.q.trim().toLowerCase()
    const minP = filters.minPrice ? Number(filters.minPrice) : null
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : null
    const minBeds = filters.bedrooms ? Number(filters.bedrooms) : null
    const minArea = filters.minArea ? Number(filters.minArea) : null

    const result = publicProperties.filter((item) => {
      if (query) {
        const haystack =
          `${item.title} ${item.location} ${item.city} ${item.propertyType} ${item.summary}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }

      if (
        filters.listingType &&
        filters.listingType !== 'All' &&
        item.listingType.toLowerCase() !== filters.listingType.toLowerCase()
      ) {
        return false
      }

      if (
        filters.location &&
        item.city.toLowerCase() !== filters.location.toLowerCase()
      ) {
        return false
      }

      if (
        filters.type &&
        item.propertyType.toLowerCase() !== filters.type.toLowerCase()
      ) {
        return false
      }

      if (minP !== null && item.price < minP) return false
      if (maxP !== null && item.price > maxP) return false
      if (minBeds !== null && item.bedrooms < minBeds) return false
      if (minArea !== null && item.areaSqFt < minArea) return false

      if (
        filters.furnishing &&
        item.specifications?.furnishing !== filters.furnishing
      ) {
        return false
      }

      if (filters.featuredOnly && !item.featured) return false

      return true
    })

    const sorted = [...result]
    if (filters.sort === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (filters.sort === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else {
      sorted.sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt))
    }

    return sorted
  }, [filters, publicProperties])

  return (
    <div className="bg-warm-white text-charcoal">
      {/* Editorial Page Header */}
      <section className="border-b border-beige bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              Discover Exceptional Properties
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              Browse architecturally distinguished apartments, villas, penthouses,
              and independent residences across India’s premier cities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-24 lg:px-10">
        <div className="rounded-2xl border border-beige bg-white p-6 shadow-sm sm:p-8">
          {/* Top Search & Buy/Rent Row */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-olive"
              />
              <input
                type="text"
                value={filters.q}
                onChange={(e) => updateFilters({ q: e.target.value })}
                placeholder="Search by residence name, neighbourhood, or city..."
                aria-label="Search properties"
                className="w-full rounded-xl border border-beige bg-warm-white/40 py-3 pr-4 pl-11 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-charcoal focus:outline-none"
              />
            </div>

            {/* Buy / Rent Selector Pills */}
            <div
              className="inline-flex rounded-full border border-beige bg-warm-white/60 p-1"
              role="group"
              aria-label="Listing type"
            >
              {['All', 'Buy', 'Rent'].map((mode) => {
                const active = filters.listingType === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateFilters({ listingType: mode })}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                      active
                        ? 'bg-charcoal text-warm-white'
                        : 'text-charcoal/75 hover:text-charcoal'
                    }`}
                  >
                    {mode}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Primary Filters Grid */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label
                htmlFor="filter-location"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => updateFilters({ location: e.target.value })}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="">All Locations</option>
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Property Type
              </label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(e) => updateFilters({ type: e.target.value })}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="">All Types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-min-price"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Min Price
              </label>
              <select
                id="filter-min-price"
                value={filters.minPrice}
                onChange={(e) => updateFilters({ minPrice: e.target.value })}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                {MIN_PRICE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-max-price"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Max Price
              </label>
              <select
                id="filter-max-price"
                value={filters.maxPrice}
                onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                {MAX_PRICE_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-bedrooms"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Bedrooms
              </label>
              <select
                id="filter-bedrooms"
                value={filters.bedrooms}
                onChange={(e) => updateFilters({ bedrooms: e.target.value })}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                {BEDROOM_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Actions Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-beige/80 pt-4">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-muted-olive"
            >
              <SlidersHorizontal size={15} />
              <span>{showAdvanced ? 'Hide Advanced Filters' : 'Advanced Filters'}</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive transition-colors hover:text-charcoal"
              >
                <RotateCcw size={14} />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          {/* Collapsible Advanced Filters Panel */}
          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-beige/70 pt-5 sm:grid-cols-3 sm:items-end">
                  <div>
                    <label
                      htmlFor="filter-min-area"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Minimum Area (sq ft)
                    </label>
                    <select
                      id="filter-min-area"
                      value={filters.minArea}
                      onChange={(e) => updateFilters({ minArea: e.target.value })}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    >
                      <option value="">Any Size</option>
                      <option value="2000">2,000+ sq ft</option>
                      <option value="3000">3,000+ sq ft</option>
                      <option value="4000">4,000+ sq ft</option>
                      <option value="5000">5,000+ sq ft</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filter-furnishing"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Furnishing
                    </label>
                    <select
                      id="filter-furnishing"
                      value={filters.furnishing}
                      onChange={(e) => updateFilters({ furnishing: e.target.value })}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    >
                      <option value="">Any Furnishing</option>
                      {FURNISHING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center pb-2.5">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-charcoal">
                      <input
                        type="checkbox"
                        checked={filters.featuredOnly}
                        onChange={(e) =>
                          updateFilters({ featuredOnly: e.target.checked })
                        }
                        className="h-4 w-4 accent-charcoal"
                      />
                      <span>Featured residences only</span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Toolbar: Count, Sort, Grid/List Toggle */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-beige pb-5 sm:flex-row sm:items-center">
          <p className="text-sm text-charcoal/75">
            Showing{' '}
            <span className="font-semibold text-charcoal">
              {filteredProperties.length}
            </span>{' '}
            {filteredProperties.length === 1 ? 'property' : 'properties'}
            {publicProperties.length !== filteredProperties.length &&
              ` of ${publicProperties.length} curated listings`}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-properties"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive"
              >
                Sort:
              </label>
              <select
                id="sort-properties"
                value={filters.sort}
                onChange={(e) => updateFilters({ sort: e.target.value })}
                className="rounded-xl border border-beige bg-white px-3 py-2 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div
              className="inline-flex rounded-full border border-beige bg-white p-1"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`cursor-pointer rounded-full p-2 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-charcoal text-warm-white'
                    : 'text-charcoal/70 hover:text-charcoal'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`cursor-pointer rounded-full p-2 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-charcoal text-warm-white'
                    : 'text-charcoal/70 hover:text-charcoal'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Property Results */}
        {filteredProperties.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'
                : 'mt-10 flex flex-col gap-6'
            }
          >
            {filteredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={index}
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-beige bg-white px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              No Residences Match Your Criteria
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/70">
              Try broadening your price range, clearing a city filter, or resetting
              all filters to explore our full portfolio.
            </p>
            <div className="mt-6">
              <Button
                variant="primary"
                size="medium"
                onClick={clearFilters}
                className="cursor-pointer"
              >
                Reset All Filters
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default PropertiesPage
