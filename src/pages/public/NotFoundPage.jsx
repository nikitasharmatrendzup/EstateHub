import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Compass } from 'lucide-react'
import Button from '../../components/common/Button'

const NotFoundPage = () => {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-28 text-center sm:py-36">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <span className="font-serif text-7xl font-semibold text-beige sm:text-8xl">
          404
        </span>

        <h1 className="mt-4 font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-charcoal/75">
          The page you are looking for may have been moved or does not exist.
          Return to the homepage or browse our curated properties.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary" size="large">
              <ArrowLeft size={17} />
              <span>Back to Homepage</span>
            </Button>
          </Link>

          <Link to="/properties">
            <Button variant="secondary" size="large">
              <Compass size={17} />
              <span>Explore Properties</span>
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default NotFoundPage
