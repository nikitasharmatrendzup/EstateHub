import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  Eye,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import Button from '../../components/common/Button'
import {
  AnimatedCounter,
  ClipRevealImage,
  ParallaxImage,
  ScrollProgressBar,
  ScrollZoomImage,
} from '../../components/common/MotionPrimitives'
import { useMarketplace } from '../../context/MarketplaceContext'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'

const INTRO_IMAGE =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80'

const COLLAGE_LARGE =
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80'

const COLLAGE_TOP =
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80'

const COLLAGE_BOTTOM =
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80'

const BANNER_IMAGE =
  'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1400&q=80'

const STORY_PHASES = [
  {
    phase: '01',
    title: 'Architectural First Principles',
    description:
      'EstateHub begins with a simple conviction: residential real estate deserves calm, honest presentation that honours light, proportion, and craft.',
  },
  {
    phase: '02',
    title: 'Structured Listing Verification',
    description:
      'Every submission goes through a review workflow so buyers encounter accurate floor area metrics, INR pricing, and authentic photography.',
  },
  {
    phase: '03',
    title: 'Direct Owner & Buyer Connection',
    description:
      'We remove unnecessary friction between discerning buyers and property owners—keeping inquiries, viewings, and status updates transparent.',
  },
  {
    phase: '04',
    title: 'Built for Modern Indian Cities',
    description:
      'From courtyard homes in New Delhi to coastal apartments in Mumbai and villas in Bangalore, our portfolio reflects India’s finest neighbourhoods.',
  },
]

const PRINCIPLES = [
  {
    title: 'Trust & Transparency',
    description:
      'Clear area measurements, upfront INR pricing, and honest property specifications so every decision rests on reliable details.',
    icon: ShieldCheck,
  },
  {
    title: 'Architectural Curation',
    description:
      'We prioritise residences distinguished by natural light, spatial proportion, and thoughtful materials over unvetted volume.',
    icon: Compass,
  },
  {
    title: 'Direct Clarity',
    description:
      'Whether acquiring a home or presenting one for sale, EstateHub keeps communication between buyers and owners straightforward.',
    icon: FileCheck2,
  },
  {
    title: 'Editorial Presentation',
    description:
      'Homes deserve to be experienced with calm visual clarity—allowing buyers to appreciate architecture and neighbourhood context.',
    icon: Eye,
  },
]

const AboutPage = () => {
  const { publicProperties } = useMarketplace()
  const collageRef = useRef(null)

  const { scrollYProgress: collageProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  })

  const leftShift = useTransform(collageProgress, [0, 1], [-24, 24])
  const rightShift = useTransform(collageProgress, [0, 1], [24, -24])

  return (
    <div className="bg-warm-white text-charcoal">
      <ScrollProgressBar />

      {/* 1. Full-Width Architectural Hero */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="relative flex min-h-[72vh] items-center">
          <ParallaxImage
            src={HERO_IMAGE}
            alt="Contemporary architectural home exterior at dusk"
            className="absolute inset-0 h-full w-full"
            offset={50}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/30" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                A Calm, Architectural Approach to Finding Home
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-warm-white/85 sm:text-lg">
                EstateHub is a modern real estate marketplace built around
                architectural clarity, verified property presentation, and direct
                trust between buyers and homeowners. Find your place. Feel at home.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction Split Layout */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Designed Around How People Truly Choose a Residence
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75">
              Buying or selling a home is one of the most considered decisions a
              household makes. Instead of noisy listings and repetitive clutter,
              EstateHub focuses on clear architectural context—highlighting floor
              plans, orientation, neighbourhood character, and transparent INR
              pricing.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              For property owners, we provide an editorial stage that honours the
              craftsmanship of their residence and connects them directly with
              genuinely interested buyers, alongside select long-term leasing.
            </p>
            <div className="mt-8">
              <Link to="/properties">
                <Button variant="primary" size="medium">
                  <span>Explore the Portfolio</span>
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ScrollZoomImage
              src={INTRO_IMAGE}
              alt="Bright minimalist living room interior with natural stone and timber"
              className="aspect-[16/11] rounded-2xl border border-beige shadow-md"
              direction="in"
            />
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Image Collage with Opposite-Direction Scroll Movement */}
      <section ref={collageRef} className="overflow-hidden border-y border-beige bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Light, Proportion, and Enduring Craft
            </h2>
            <p className="mt-3 text-base text-charcoal/70">
              Every home in our collection is selected for its spatial integrity and
              connection to its surroundings.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <motion.div style={{ y: leftShift }} className="lg:col-span-7">
              <ClipRevealImage
                src={COLLAGE_LARGE}
                alt="Expansive modern architectural living space"
                className="aspect-[16/11] h-full rounded-2xl border border-beige shadow-sm"
              />
            </motion.div>

            <motion.div
              style={{ y: rightShift }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              <ClipRevealImage
                src={COLLAGE_TOP}
                alt="Architectural kitchen and dining pavilion"
                delay={0.1}
                className="aspect-[16/9] rounded-2xl border border-beige shadow-sm"
              />
              <ClipRevealImage
                src={COLLAGE_BOTTOM}
                alt="Warm timber staircase and gallery corridor"
                delay={0.2}
                className="aspect-[16/9] rounded-2xl border border-beige shadow-sm"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Mission & Vision on High-Contrast Charcoal */}
      <section className="bg-charcoal py-24 text-warm-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-beige">
                <Target size={22} />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-semibold text-white">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-warm-white/80">
                To simplify property buying and selling by presenting homes with
                honest specifications, realistic architectural photography, and an
                uncluttered discovery experience that respects every buyer’s and
                owner’s time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-white/15 bg-white/5 p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-beige">
                <Sparkles size={22} />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-semibold text-white">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-warm-white/80">
                To set a thoughtful standard for residential real estate
                marketplaces in India—where architecture, transparency, and personal
                service come together to help people find spaces that truly feel
                like home.
              </p>
            </motion.div>
          </div>

          {/* Animated Platform Metrics */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-12 lg:grid-cols-4">
            <div>
              <p className="font-serif text-4xl font-semibold text-white">
                <AnimatedCounter value={publicProperties.length} suffix="+" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-beige">
                Curated Residences
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl font-semibold text-white">
                <AnimatedCounter value={6} />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-beige">
                Indian Metro Markets
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl font-semibold text-white">
                <AnimatedCounter value={4} />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-beige">
                Property Typologies
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl font-semibold text-white">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-beige">
                Transparent INR Data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Brand Philosophy Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            How EstateHub Approaches Every Listing
          </h2>
          <p className="mt-3 text-base text-charcoal/70">
            Four deliberate principles that shape how properties are curated,
            verified, and presented.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STORY_PHASES.map(({ phase, title, description }, idx) => (
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl border border-beige bg-white p-8 shadow-xs"
            >
              <span className="font-serif text-4xl font-semibold text-beige">
                {phase}
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Why Choose EstateHub */}
      <section className="border-t border-beige bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Why Customers Choose EstateHub
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              Every interaction on EstateHub is guided by four foundational
              commitments to trust, clarity, and architectural quality.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-beige bg-warm-white/55 p-8 transition-all duration-300 hover:border-charcoal hover:bg-warm-white hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-white text-muted-olive">
                  <Icon size={21} />
                </div>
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

      {/* 7. Full-Width Architectural Banner + CTA */}
      <section className="relative h-[52vh] min-h-[380px] overflow-hidden bg-charcoal">
        <ParallaxImage
          src={BANNER_IMAGE}
          alt="Evening view of architectural residence with warm interior glow"
          className="absolute inset-0 h-full w-full"
          offset={55}
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center text-white">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Explore Residences Curated for Modern Living
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-warm-white/85">
            Browse our current portfolio of apartments, villas, penthouses, and
            independent houses across India’s finest neighbourhoods.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/properties">
              <Button variant="light" size="large">
                <span>Explore Properties</span>
                <ArrowRight size={17} />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                size="large"
                className="border-white/50 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-charcoal"
              >
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
