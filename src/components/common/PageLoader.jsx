import { Loader2 } from 'lucide-react'

const PageLoader = () => {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[60vh] flex-col items-center justify-center bg-warm-white px-6 text-charcoal"
    >
      <Loader2 size={28} className="animate-spin text-muted-olive" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-olive">
        Loading EstateHub
      </p>
    </div>
  )
}

export default PageLoader
