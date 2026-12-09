import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Maximize2,
  Scale,
  Sparkles,
} from 'lucide-react'
import { formatINRPrice } from '../../data/properties'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'

const PropertyCard = ({ property, index = 0, viewMode = 'grid' }) => {
  const { isWishlisted, toggleWishlist, isCompared, toggleCompare } =
    useMarketplace()
  const { toast } = useToast()

  const {
    id,
    title,
    location,
    city,
    price,
    listingType,
    propertyType,
    bedrooms,
    bathrooms,
    areaSqFt,
    featured,
    image,
    summary,
  } = property

  const wishlisted = isWishlisted(id)
  const compared = isCompared(id)
  const isList = viewMode === 'list'

  const handleWishlist = () => {
    const added = toggleWishlist(id)
    toast.info(
      added ? `${title} saved to wishlist.` : `${title} removed from wishlist.`,
    )
  }

  const handleCompare = () => {
    const res = toggleCompare(id)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.info(
      res.added
        ? `${title} added to comparison.`
        : `${title} removed from comparison.`,
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.28),
        ease: 'easeOut',
      }}
      className={`group flex overflow-hidden rounded-2xl border border-beige/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Image Container */}
      <div
        className={`relative overflow-hidden bg-beige/40 ${
          isList
            ? 'aspect-[16/11] md:aspect-auto md:w-84 md:shrink-0 lg:w-96'
            : 'aspect-[16/11]'
        }`}
      >
        <Link to={`/properties/${id}`} className="block h-full w-full">
          <img
            src={image}
            alt={`${title} in ${location}, ${city}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/15 opacity-75 transition-opacity duration-300 group-hover:opacity-90" />
        </Link>

        {/* Top-Left Status & Featured Pills */}
        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-charcoal/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-warm-white backdrop-blur-sm">
            For {listingType}
          </span>
          {featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted-olive/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
              <Sparkles size={11} />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* Top-Right Wishlist & Compare Actions */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.86 }}
            onClick={handleCompare}
            aria-label={
              compared
                ? `Remove ${title} from comparison`
                : `Add ${title} to comparison`
            }
            aria-pressed={compared}
            title={compared ? 'In comparison' : 'Compare property'}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-colors duration-200 ${
              compared
                ? 'border-muted-olive bg-muted-olive text-white'
                : 'border-white/70 bg-white/90 text-charcoal hover:bg-white'
            }`}
          >
            <Scale size={16} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.86 }}
            onClick={handleWishlist}
            aria-label={
              wishlisted
                ? `Remove ${title} from wishlist`
                : `Save ${title} to wishlist`
            }
            aria-pressed={wishlisted}
            title={wishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-colors duration-200 ${
              wishlisted
                ? 'border-charcoal bg-charcoal text-warm-white'
                : 'border-white/70 bg-white/90 text-charcoal hover:bg-white'
            }`}
          >
            <Heart size={16} className={wishlisted ? 'fill-current' : ''} />
          </motion.button>
        </div>

        {/* Bottom-Left Property Type Tag on Photo */}
        <div className="pointer-events-none absolute bottom-4 left-4">
          <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-charcoal backdrop-blur-sm">
            {propertyType}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col p-6 ${isList ? 'justify-between md:p-8' : ''}`}
      >
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-olive">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">
              {location}, {city}
            </span>
          </div>

          <Link to={`/properties/${id}`} className="mt-2.5 block">
            <h3 className="font-serif text-xl font-semibold leading-snug text-charcoal transition-colors duration-200 group-hover:text-muted-olive sm:text-[22px]">
              {title}
            </h3>
          </Link>

          <p className="mt-3 font-serif text-2xl font-semibold tracking-tight text-charcoal">
            {formatINRPrice(price, listingType)}
          </p>

          {isList && summary && (
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              {summary}
            </p>
          )}
        </div>

        <div>
          {/* Specs Row */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-y border-beige/70 py-3.5 text-xs font-medium text-charcoal/80">
            <div className="flex items-center gap-1.5">
              <BedDouble size={15} className="shrink-0 text-muted-olive" />
              <span>{bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath size={15} className="shrink-0 text-muted-olive" />
              <span>{bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 size={14} className="shrink-0 text-muted-olive" />
              <span>{areaSqFt.toLocaleString('en-IN')} sq ft</span>
            </div>
          </div>

          {/* Footer Action */}
          <div className="mt-5 flex items-center justify-between">
            <Link
              to={`/properties/${id}`}
              className="inline-flex items-center gap-2 rounded-full bg-warm-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-all duration-300 group-hover:bg-charcoal group-hover:text-warm-white"
            >
              <span>View Details</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default PropertyCard
