import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Scale, X } from 'lucide-react'
import Button from '../common/Button'
import { useMarketplace } from '../../context/MarketplaceContext'

const CompareBar = () => {
  const { compareProperties, toggleCompare, clearCompare } = useMarketplace()
  const { pathname } = useLocation()

  if (compareProperties.length === 0 || pathname === '/compare') {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-white/15 bg-charcoal/95 p-4 text-warm-white shadow-2xl backdrop-blur-md sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-beige">
              <Scale size={15} />
              <span>Compare ({compareProperties.length}/3)</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {compareProperties.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-warm-white"
                >
                  <span className="max-w-36 truncate">{item.title}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    aria-label={`Remove ${item.title} from comparison`}
                    className="cursor-pointer text-warm-white/70 hover:text-white"
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearCompare}
              className="cursor-pointer text-xs font-medium text-warm-white/70 underline underline-offset-4 hover:text-white"
            >
              Clear
            </button>
            <Link to="/compare">
              <Button variant="light" size="small">
                <span>Compare Now</span>
                <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CompareBar
