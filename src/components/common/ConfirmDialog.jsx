import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Button from './Button'

const ConfirmDialog = ({
  open,
  title = 'Confirm Action',
  description = 'Are you sure you want to continue?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary',
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCancel?.()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onCancel])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-beige bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close dialog"
              className="absolute top-5 right-5 cursor-pointer text-charcoal/50 transition-colors hover:text-charcoal"
            >
              <X size={18} />
            </button>

            <h2
              id="confirm-dialog-title"
              className="font-serif text-2xl font-semibold text-charcoal"
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={onCancel}
                className="cursor-pointer"
              >
                {cancelLabel}
              </Button>
              <Button
                type="button"
                variant={variant}
                size="small"
                onClick={onConfirm}
                className="cursor-pointer"
              >
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default ConfirmDialog
