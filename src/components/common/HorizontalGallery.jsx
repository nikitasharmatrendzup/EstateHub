import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const HorizontalGallery = ({
  title,
  subtitle,
  actionSlot = null,
  children,
  className = '',
}) => {
  const scrollerRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 })

  const scrollByStep = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    const step = Math.max(el.clientWidth * 0.75, 300)
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    })
  }

  const handleMouseDown = (event) => {
    const el = scrollerRef.current
    if (!el) return
    setIsDragging(true)
    dragStartRef.current = {
      x: event.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
  }

  const handleMouseMove = (event) => {
    if (!isDragging || !scrollerRef.current) return
    event.preventDefault()
    const x = event.pageX - scrollerRef.current.offsetLeft
    const walk = (x - dragStartRef.current.x) * 1.25
    scrollerRef.current.scrollLeft = dragStartRef.current.scrollLeft - walk
  }

  const stopDragging = () => {
    setIsDragging(false)
  }

  return (
    <div className={className}>
      {/* Header + Controls */}
      <div className="flex flex-col justify-between gap-6 border-b border-beige pb-6 md:flex-row md:items-end">
        <div>
          {title && (
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2.5 max-w-2xl text-sm text-charcoal/70 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {actionSlot}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollByStep('prev')}
              aria-label="Scroll previous"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-beige bg-white text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-warm-white"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollByStep('next')}
              aria-label="Scroll next"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-beige bg-white text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-warm-white"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Draggable / Swipeable Horizontal Track */}
      <div
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export default HorizontalGallery
