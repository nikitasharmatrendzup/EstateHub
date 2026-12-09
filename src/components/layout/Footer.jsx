import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../common/Logo'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Properties for Sale', to: '/properties?listingType=Buy' },
  { label: 'Properties for Rent', to: '/properties?listingType=Rent' },
  { label: 'Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const PROPERTY_CATEGORIES = [
  { label: 'Luxury Villas', to: '/properties?category=villa' },
  { label: 'Modern Apartments', to: '/properties?category=apartment' },
  { label: 'Penthouses', to: '/properties?category=penthouse' },
  { label: 'Independent Houses', to: '/properties?category=independent-house' },
]

const FEATURED_CITIES = [
  { label: 'New Delhi', to: '/properties?location=New%20Delhi' },
  { label: 'Mumbai', to: '/properties?location=Mumbai' },
  { label: 'Bangalore', to: '/properties?location=Bangalore' },
  { label: 'Gurgaon', to: '/properties?location=Gurgaon' },
  { label: 'Pune', to: '/properties?location=Pune' },
  { label: 'Noida', to: '/properties?location=Noida' },
]

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { label: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-warm-white">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:px-10">
        {/* Top Editorial Banner */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              Discover Residences Worth Calling Home
            </h2>
            <p className="mt-2 max-w-xl text-sm text-warm-white/70">
              Explore verified homes for purchase and select leases across India’s
              finest residential enclaves.
            </p>
          </div>
          <Link
            to="/contact?subject=list-property"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-charcoal"
          >
            <span>List Your Property</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Multi-column Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 py-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-warm-white/70">
              Curating architectural residences, contemporary apartments, and timeless
              living spaces for discerning buyers and homeowners.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-warm-white/80 transition-colors duration-300 hover:border-warm-white hover:bg-warm-white hover:text-charcoal"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-beige">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-warm-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-beige">
              Typologies
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {PROPERTY_CATEGORIES.map((category) => (
                <li key={category.to}>
                  <Link
                    to={category.to}
                    className="text-warm-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Cities */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-beige">
              Cities
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {FEATURED_CITIES.map((city) => (
                <li key={city.to}>
                  <Link
                    to={city.to}
                    className="text-warm-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {city.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-beige">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-warm-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-muted-olive" />
                <span>
                  Connaught Place,
                  <br />
                  New Delhi, Delhi – 110001, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-muted-olive" />
                <a
                  href="tel:+919876543210"
                  className="transition-colors hover:text-white"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-muted-olive" />
                <a
                  href="mailto:hello@estatehub.com"
                  className="break-all transition-colors hover:text-white"
                >
                  hello@estatehub.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-warm-white/55 sm:flex-row">
          <p>&copy; {currentYear} EstateHub. Find your place. Feel at home.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="transition-colors hover:text-warm-white">
              About EstateHub
            </Link>
            <Link to="/contact" className="transition-colors hover:text-warm-white">
              Advisory Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
