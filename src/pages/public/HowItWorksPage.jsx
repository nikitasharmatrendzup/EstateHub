import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileText,
  Handshake,
  MessageSquare,
  Search,
  UserPlus,
} from 'lucide-react'
import Button from '../../components/common/Button'
import {
  ClipRevealImage,
  ParallaxImage,
  ScrollProgressBar,
} from '../../components/common/MotionPrimitives'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1400&q=80'

const INTERLUDE_IMAGE =
  'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=80'

const BUYER_STEPS = [
  {
    step: '01',
    title: 'Discover Properties',
    description:
      'Filter curated residences across India’s premier cities by budget in INR, architectural typology, bedrooms, and neighbourhood character.',
    detail:
      'Every search carries cleanly via URL parameters, letting you compare apartments, villas, penthouses, and courtyard homes without visual clutter.',
    icon: Search,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '02',
    title: 'Explore Property Details',
    description:
      'Review high-resolution photography galleries, floor area measurements, orientation, furnishing status, and neighbourhood context.',
    detail:
      'Shortlist favourites into your persistent Wishlist and compare up to three residences side by side on price per square foot and specifications.',
    icon: Eye,
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '03',
    title: 'Connect with the Owner',
    description:
      'Submit a direct inquiry from any property page to ask questions, request floor details, or express purchase intent.',
    detail:
      'Every submitted inquiry is saved to your Buyer Workspace so you can track responses and status updates from the property owner.',
    icon: MessageSquare,
    image:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '04',
    title: 'Arrange a Visit',
    description:
      'Coordinate a scheduled private walkthrough to experience the natural light, acoustic calm, and proportions of the residence in person.',
    detail:
      'Property owners update inquiry statuses from New to Scheduled so both parties stay aligned on viewing dates.',
    icon: CalendarCheck,
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '05',
    title: 'Complete Your Purchase',
    description:
      'Move forward with transparent INR pricing and verified specifications to finalise your residential acquisition with confidence.',
    detail:
      'EstateHub keeps buying and selling clear from first shortlist to final handover.',
    icon: CheckCircle2,
    image:
      'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1400&q=80',
  },
]

const SELLER_STEPS = [
  {
    step: '01',
    title: 'Register Your Account',
    description:
      'Create a Seller profile on EstateHub to access your dedicated property management workspace and buyer inquiry inbox.',
    icon: UserPlus,
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '02',
    title: 'Submit Property Details',
    description:
      'Add your residence with INR pricing, area in sq ft, amenities, orientation, and multiple high-resolution photographs—with live card preview.',
    icon: FileText,
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '03',
    title: 'Get Your Listing Reviewed',
    description:
      'Submissions enter our review queue so only complete, verified, and available residences appear publicly on the marketplace.',
    icon: ClipboardCheck,
    image:
      'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80',
  },
  {
    step: '04',
    title: 'Connect with Interested Buyers',
    description:
      'Receive buyer inquiries directly in your Seller Dashboard and update each inquiry status as you contact and schedule visits.',
    icon: MessageSquare,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    step: '05',
    title: 'Complete Your Sale',
    description:
      'Once your transaction concludes, mark your listing as Sold or Rented in a single click so public availability stays accurate.',
    icon: Handshake,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
]

const HowItWorksPage = () => {
  const [activeBuyerStep, setActiveBuyerStep] = useState(0)
  const buyerTimelineRef = useRef(null)

  const { scrollYProgress: buyerLineProgress } = useScroll({
    target: buyerTimelineRef,
    offset: ['start 65%', 'end 75%'],
  })

  const currentBuyer = BUYER_STEPS[activeBuyerStep] || BUYER_STEPS[0]

  return (
    <div className="bg-warm-white text-charcoal">
      <ScrollProgressBar />

      {/* 1. Large Architectural Hero */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="relative flex min-h-[68vh] items-center">
          <ParallaxImage
            src={HERO_IMAGE}
            alt="Architectural concrete and timber residential gallery"
            className="absolute inset-0 h-full w-full"
            offset={45}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/35" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                How EstateHub Works for Buyers and Sellers
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-warm-white/85 sm:text-lg">
                Scroll through our five-stage buyer and seller journeys—built to
                bring architectural clarity, verified listings, and direct
                communication to every residential transaction.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#buyer-journey">
                  <Button variant="light" size="large">
                    <span>Explore Buyer Journey</span>
                    <ArrowRight size={17} />
                  </Button>
                </a>
                <a href="#seller-journey">
                  <Button
                    variant="outline"
                    size="large"
                    className="border-white/50 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-charcoal"
                  >
                    <span>Explore Seller Journey</span>
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Storytelling Section — For Buyers */}
      <section id="buyer-journey" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-beige pb-8 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              The Buyer Journey
            </h2>
            <p className="mt-3 max-w-xl text-sm text-charcoal/75 sm:text-base">
              As you scroll through each stage, preview how EstateHub guides you from
              first discovery to final acquisition.
            </p>
          </div>
          <Link to="/properties?listingType=Buy">
            <Button variant="primary" size="medium">
              <span>Browse Homes for Sale</span>
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div
          ref={buyerTimelineRef}
          className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Sticky Image & Active Step Caption */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-beige bg-white shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden bg-beige/30">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentBuyer.image}
                    src={currentBuyer.image}
                    alt={currentBuyer.title}
                    initial={{ opacity: 0.25, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
                  <div>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-wider backdrop-blur-sm">
                      Step {currentBuyer.step} of 05
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold">
                      {currentBuyer.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-charcoal/80">
                  {currentBuyer.detail}
                </p>

                {/* Step Selector Dots */}
                <div className="mt-5 flex items-center gap-2">
                  {BUYER_STEPS.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveBuyerStep(idx)}
                      aria-label={`Select buyer step ${item.step}: ${item.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === activeBuyerStep
                          ? 'w-8 bg-charcoal'
                          : 'w-2.5 bg-beige hover:bg-muted-olive'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Timeline with Animated Connecting Line */}
          <div className="relative pl-8 sm:pl-12 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-beige sm:left-5"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: buyerLineProgress }}
              className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-charcoal sm:left-5"
            />

            <div className="space-y-10">
              {BUYER_STEPS.map(({ step, title, description, icon: Icon }, idx) => {
                const isActive = idx === activeBuyerStep
                return (
                  <motion.div
                    key={step}
                    onViewportEnter={() => setActiveBuyerStep(idx)}
                    viewport={{ amount: 0.55 }}
                    onClick={() => setActiveBuyerStep(idx)}
                    className={`relative cursor-pointer rounded-2xl border p-7 transition-all duration-300 sm:p-8 ${
                      isActive
                        ? 'border-charcoal bg-white shadow-md'
                        : 'border-beige bg-white/70 hover:border-charcoal/50 hover:bg-white'
                    }`}
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-9 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors sm:-left-10 ${
                        isActive
                          ? 'border-charcoal bg-charcoal text-warm-white'
                          : 'border-beige bg-warm-white text-muted-olive'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-3xl font-semibold text-beige">
                        {step}
                      </span>
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-charcoal bg-charcoal text-warm-white'
                            : 'border-beige bg-warm-white text-muted-olive'
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Parallax Interlude */}
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden bg-charcoal">
        <ParallaxImage
          src={INTERLUDE_IMAGE}
          alt="Sunlit architectural courtyard and glass pavilion"
          className="absolute inset-0 h-full w-full"
          offset={60}
        />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Every Residence Presented With Editorial Care
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-warm-white/85 sm:text-base">
            From private walkthroughs to direct listing management, EstateHub
            bridges architectural storytelling with practical marketplace tools.
          </p>
        </div>
      </section>

      {/* 4. Seller Journey — Visual Alternating Timeline */}
      <section id="seller-journey" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-beige pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                The Seller Journey
              </h2>
              <p className="mt-3 max-w-xl text-sm text-charcoal/75 sm:text-base">
                Publish your residence in minutes, track review approval, and manage
                every buyer inquiry from one workspace.
              </p>
            </div>

            <Link to="/contact?subject=list-property">
              <Button variant="secondary" size="medium">
                <span>List Your Property</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          <div className="mt-16 space-y-16">
            {SELLER_STEPS.map(({ step, title, description, icon: Icon, image }, idx) => {
              const reversed = idx % 2 === 1
              return (
                <div
                  key={step}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <ClipRevealImage
                      src={image}
                      alt={title}
                      className="aspect-[16/10] rounded-2xl border border-beige shadow-sm"
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: reversed ? -24 : 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className={`rounded-2xl border border-beige bg-warm-white/55 p-8 sm:p-10 lg:col-span-6 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl font-semibold text-beige">
                        {step}
                      </span>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-beige bg-white text-muted-olive">
                        <Icon size={21} />
                      </div>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                      {title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {description}
                    </p>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="rounded-3xl border border-beige bg-beige/40 px-6 py-16 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Ready to Begin Your Buying or Selling Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Explore verified residences for purchase, browse select rental homes, or
            register as a Seller to publish your first listing.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/properties?listingType=Buy">
              <Button variant="primary" size="large">
                <span>Browse Homes for Sale</span>
                <ArrowRight size={17} />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="secondary" size="large">
                Create Seller Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HowItWorksPage
