import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  ...props
}) => {
  const baseStyles =
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50'

  const variants = {
    primary:
      'bg-charcoal text-warm-white shadow-sm hover:bg-muted-olive hover:shadow-md',
    secondary:
      'border border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white',
    outline:
      'border border-beige bg-white/70 text-charcoal hover:border-charcoal hover:bg-white',
    light:
      'bg-white text-charcoal shadow-sm hover:bg-beige hover:shadow-md',
  }

  const sizes = {
    small: 'px-5 py-2 text-xs',
    medium: 'px-6 py-3 text-sm',
    large: 'px-8 py-4 text-sm sm:text-base',
  }

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={disabled || loading ? undefined : { y: -1 }}
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 size={17} className="animate-spin" />}
      {children}
    </motion.button>
  )
}

export default Button
