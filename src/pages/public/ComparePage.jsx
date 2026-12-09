import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Scale, Trash2, X } from 'lucide-react'
import Button from '../../components/common/Button'
import { formatINRPrice } from '../../data/properties'
import { useMarketplace } from '../../context/MarketplaceContext'

const ComparePage = () => {
  const { compareProperties, toggleCompare, clearCompare } = useMarketplace()

  if (compareProperties.length === 0) {
    return (
      <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-28 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-beige bg-white text-muted-olive">
          <Scale size={24} />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          No Properties Selected for Comparison
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Select up to 3 properties using the compare icon on any listing card to
          evaluate prices, area, specifications, and amenities side by side.
        </p>
        <div className="mt-8">
          <Link to="/properties">
            <Button variant="primary" size="large" className="cursor-pointer">
              Explore Properties
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  const rows = [
    {
      label: 'Listing Type',
      render: (p) => `For ${p.listingType}`,
    },
    {
      label: 'Property Type',
      render: (p) => p.propertyType,
    },
    {
      label: 'Location',
      render: (p) => `${p.location}, ${p.city}`,
    },
    {
      label: 'Price',
      render: (p) => (
        <span className="font-serif text-lg font-semibold text-charcoal">
          {formatINRPrice(p.price, p.listingType)}
        </span>
      ),
    },
    {
      label: 'Rate / sq ft',
      render: (p) =>
        p.listingType === 'Buy' && p.areaSqFt
          ? `₹${Math.round(p.price / p.areaSqFt).toLocaleString('en-IN')} / sq ft`
          : '—',
    },
    {
      label: 'Area',
      render: (p) => `${p.areaSqFt.toLocaleString('en-IN')} sq ft`,
    },
    {
      label: 'Bedrooms',
      render: (p) => `${p.bedrooms} Bedrooms`,
    },
    {
      label: 'Bathrooms',
      render: (p) => `${p.bathrooms} Bathrooms`,
    },
    {
      label: 'Facing',
      render: (p) => p.specifications?.facing || '—',
    },
    {
      label: 'Furnishing',
      render: (p) => p.specifications?.furnishing || '—',
    },
    {
      label: 'Possession',
      render: (p) => p.specifications?.possession || '—',
    },
    {
      label: 'Amenities',
      render: (p) =>
        p.amenities?.length ? p.amenities.slice(0, 4).join(', ') : '—',
    },
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
      <div className="flex flex-col justify-between gap-4 border-b border-beige pb-8 sm:flex-row sm:items-end">
        <div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive hover:text-charcoal"
          >
            <ArrowLeft size={14} />
            <span>Back to Properties</span>
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Compare Properties ({compareProperties.length}/3)
          </h1>
        </div>

        <Button
          variant="outline"
          size="small"
          onClick={clearCompare}
          className="cursor-pointer"
        >
          <Trash2 size={15} />
          <span>Clear All</span>
        </Button>
      </div>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-beige bg-white shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-beige bg-warm-white/50">
              <th className="w-48 p-5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
                Specification
              </th>
              {compareProperties.map((property) => (
                <th key={property.id} className="min-w-60 p-5 align-top">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-beige bg-beige/30">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleCompare(property.id)}
                      aria-label={`Remove ${property.title} from comparison`}
                      className="absolute top-2 right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center bg-charcoal/85 text-warm-white hover:bg-charcoal"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <Link
                    to={`/properties/${property.id}`}
                    className="mt-3 block font-serif text-lg font-semibold text-charcoal hover:text-muted-olive"
                  >
                    {property.title}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-beige/70 text-sm">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-warm-white/30">
                <td className="p-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-olive">
                  {row.label}
                </td>
                {compareProperties.map((property) => (
                  <td key={property.id} className="p-5 text-charcoal/85">
                    {row.render(property)}
                  </td>
                ))}
              </tr>
            ))}

            <tr>
              <td className="p-5" />
              {compareProperties.map((property) => (
                <td key={property.id} className="p-5">
                  <Link
                    to={`/properties/${property.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-muted-olive"
                  >
                    <span>View Full Details</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ComparePage
