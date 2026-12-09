import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-20 right-0 left-0 z-40 h-[2px] origin-left bg-muted-olive"
    />
  )
}

export const ParallaxImage = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 55,
  zoomRange = [1.08, 1],
}) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset])
  const scale = useTransform(scrollYProgress, [0, 1], zoomRange)

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  )
}

export const ScrollZoomImage = ({
  src,
  alt,
  className = '',
  direction = 'in',
}) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const range = direction === 'in' ? [1, 1.14] : [1.14, 1]
  const scale = useTransform(scrollYProgress, [0, 1], range)

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ scale }}
        className="h-full w-full object-cover will-change-transform"
      />
    </div>
  )
}

export const ClipRevealImage = ({
  src,
  alt,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full object-cover"
      />
    </motion.div>
  )
}

export const AnimatedCounter = ({ value, suffix = '', duration = 1.4 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}
