import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const TOAST_STYLES = {
  success: {
    icon: CheckCircle2,
    border: 'border-muted-olive',
    iconColor: 'text-muted-olive',
  },
  error: {
    icon: AlertCircle,
    border: 'border-red-700',
    iconColor: 'text-red-700',
  },
  info: {
    icon: Info,
    border: 'border-charcoal',
    iconColor: 'text-charcoal',
  },
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const addToast = useCallback(
    (message, type = 'info', duration = 4000) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev, { id, message, type }])

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id)
        }, duration)
      }
      return id
    },
    [dismissToast],
  )

  const toast = useMemo(
    () => ({
      success: (msg, duration) => addToast(msg, 'success', duration),
      error: (msg, duration) => addToast(msg, 'error', duration),
      info: (msg, duration) => addToast(msg, 'info', duration),
    }),
    [addToast],
  )

  return (
    <ToastContext.Provider value={{ toast, dismissToast }}>
      {children}

      {/* Global Toast Stack */}
      <div
        aria-live="polite"
        aria-label="Notifications"
        className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-full max-w-sm flex-col gap-3 px-4 sm:right-6 sm:bottom-6 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((item) => {
            const config = TOAST_STYLES[item.type] || TOAST_STYLES.info
            const Icon = config.icon

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border border-beige border-l-4 bg-white p-4 shadow-xl ${config.border}`}
              >
                <Icon size={18} className={`mt-0.5 shrink-0 ${config.iconColor}`} />
                <p className="flex-1 text-sm leading-snug text-charcoal">
                  {item.message}
                </p>
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  aria-label="Dismiss notification"
                  className="cursor-pointer text-charcoal/50 transition-colors hover:text-charcoal"
                >
                  <X size={16} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
