import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Calculator,
  Compass,
  FileCheck2,
  Handshake,
  Home,
  ShieldCheck,
  Users,
} from 'lucide-react'
import Button from '../../components/common/Button'

const SERVICES_HERO_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80'

const PRIMARY_SERVICES = [
  {
    title: 'Property Buying Assistance',
    description:
      'From defining your architectural preferences and budget in INR to shortlisting verified residences, arranging private viewings, and guiding your acquisition with clarity.',
    highlights: [
      'Curated property shortlisting aligned with your lifestyle and location goals',
      'Detailed property specifications, area metrics, and neighbourhood context',
      'Coordinated site visits and direct communication with verified owners',
    ],
    ctaLabel: 'Explore Properties for Sale',
    ctaTo: '/properties?listingType=Buy',
    icon: Home,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Property Selling Assistance',
    description:
      'Present your residence to serious, qualified buyers through editorial photography, structured property documentation, and a refined marketplace experience.',
    highlights: [
      'Architectural editorial presentation that highlights your home’s true character',
      'Structured listing review to build immediate confidence with buyers',
      'Direct buyer inquiries managed cleanly without clutter',
    ],
    ctaLabel: 'List Your Property',
    ctaTo: '/contact?subject=list-property',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
]

const SUPPORTING_SERVICES = [
  {
    title: 'Property Valuation Guidance',
    description:
      'Thoughtful market-aligned pricing guidance based on locality, architectural quality, floor area, and recent residential benchmarks.',
    icon: Calculator,
  },
  {
    title: 'Property Consultation',
    description:
      'One-on-one advisory conversations to help buyers and homeowners evaluate neighbourhood suitability, layouts, and long-term usability.',
    icon: Compass,
  },
  {
    title: 'Verified Property Listings',
    description:
      'Structured listing checks focused on accurate property specifications, clear ownership intent, and realistic architectural photography.',
    icon: ShieldCheck,
  },
  {
    title: 'Buyer & Seller Support',
    description:
      'Responsive guidance from your first inquiry or listing submission through viewings, follow-ups, and final transaction coordination.',
    icon: Users,
  },
]

const ServicesPage = () => {
  return (
    <div className="bg-warm-white text-charcoal">
      {/* Page Hero */}
      <section className="border-b border-beige bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Real Estate Services Built Around Clarity and Trust
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              EstateHub supports buyers and property owners across every stage of
              purchasing and selling distinguished homes—combining architectural
              presentation with transparent property guidance.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/properties?listingType=Buy">
                <Button variant="primary" size="large" className="cursor-pointer">
                  <span>Browse Properties</span>
                  <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" size="large" className="cursor-pointer">
                  Speak With Us
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="overflow-hidden rounded-2xl border border-beige shadow-sm lg:col-span-6"
          >
            <img
              src={SERVICES_HERO_IMAGE}
              alt="Modern architectural residence with floor-to-ceiling glass"
              className="aspect-[16/11] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Primary Focus: Buying & Selling */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Dedicated Buying and Selling Assistance
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75">
            Whether you are acquiring a primary residence or presenting a home to the
            market, our core services centre on decisive, well-informed property
            transactions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {PRIMARY_SERVICES.map(
            (
              { title, description, highlights, ctaLabel, ctaTo, icon: Icon, image },
              index,
            ) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-beige bg-white shadow-xs transition-all duration-300 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-beige/30">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-beige bg-warm-white text-charcoal">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-beige/80 pt-6">
                      {highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-charcoal/80"
                        >
                          <FileCheck2
                            size={16}
                            className="mt-0.5 shrink-0 text-muted-olive"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link to={ctaTo}>
                      <Button variant="primary" size="medium" className="cursor-pointer">
                        <span>{ctaLabel}</span>
                        <ArrowRight size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ),
          )}
        </div>
      </section>

      {/* Supporting Advisory Services */}
      <section className="border-y border-beige bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Comprehensive Advisory &amp; Listing Support
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              Every transaction is backed by practical guidance, verified property
              presentation, and attentive support for both buyers and sellers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORTING_SERVICES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-beige bg-warm-white/55 p-8 transition-all duration-300 hover:border-charcoal hover:bg-warm-white hover:shadow-md"
              >
                <Icon size={22} className="text-muted-olive" />
                <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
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

      {/* Bottom CTA */}
      <section className="bg-warm-white py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Handshake size={28} className="mx-auto text-muted-olive" />
          <h2 className="mt-5 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Ready to Discuss Your Next Residence or Listing?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Explore curated homes currently available for purchase or reach out to our
            team to showcase your property on EstateHub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/properties">
              <Button variant="primary" size="large" className="cursor-pointer">
                Explore Properties
              </Button>
            </Link>
            <Link to="/contact?subject=list-property">
              <Button variant="secondary" size="large" className="cursor-pointer">
                List Your Property
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
