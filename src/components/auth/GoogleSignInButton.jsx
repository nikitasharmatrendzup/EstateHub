import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Loader2 } from 'lucide-react'

const GoogleSignInButton = ({
  onCredential,
  onError,
  text = 'continue_with',
  disabled = false,
}) => {
  const buttonContainerRef = useRef(null)
  const onCredentialRef = useRef(onCredential)
  const onErrorRef = useRef(onError)
  const [scriptReady, setScriptReady] = useState(() =>
    Boolean(window.google?.accounts?.id),
  )

  useEffect(() => {
    onCredentialRef.current = onCredential
    onErrorRef.current = onError
  }, [onCredential, onError])

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  useEffect(() => {
    if (!clientId) return undefined
    if (window.google?.accounts?.id) {
      return undefined
    }

    const interval = window.setInterval(() => {
      if (window.google?.accounts?.id) {
        setScriptReady(true)
        window.clearInterval(interval)
      }
    }, 150)

    const timeout = window.setTimeout(() => {
      window.clearInterval(interval)
    }, 8000)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(timeout)
    }
  }, [clientId])

  useEffect(() => {
    if (!clientId || !scriptReady || !buttonContainerRef.current) return
    const gsi = window.google?.accounts?.id
    if (!gsi) return

    buttonContainerRef.current.innerHTML = ''

    gsi.initialize({
      client_id: clientId,
      callback: (response) => {
        if (response?.credential) {
          onCredentialRef.current?.(response.credential)
        } else {
          onErrorRef.current?.('Google Sign-In was cancelled or did not return a credential.')
        }
      },
      auto_select: false,
      cancel_on_tap_outside: true,
    })

    gsi.renderButton(buttonContainerRef.current, {
      theme: 'outline',
      size: 'large',
      type: 'standard',
      shape: 'pill',
      text,
      width: Math.min(buttonContainerRef.current.offsetWidth || 360, 400),
    })
  }, [clientId, scriptReady, text])

  if (!clientId) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-amber-700/30 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
        <AlertCircle size={17} className="mt-0.5 shrink-0 text-amber-700" />
        <div>
          <p className="font-semibold">Google Client ID Not Configured</p>
          <p className="mt-1">
            Set <code className="font-mono">VITE_GOOGLE_CLIENT_ID</code> in your
            local <code className="font-mono">.env</code> or Vercel environment
            variables to enable Google Sign-In.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {!scriptReady && (
        <div className="flex h-11 items-center justify-center gap-2 rounded-full border border-beige bg-warm-white/60 text-xs text-charcoal/70">
          <Loader2 size={15} className="animate-spin text-muted-olive" />
          <span>Loading Google Sign-In...</span>
        </div>
      )}
      <div
        ref={buttonContainerRef}
        className={`flex min-h-11 w-full items-center justify-center ${
          disabled ? 'pointer-events-none opacity-60' : ''
        }`}
      />
    </div>
  )
}

export default GoogleSignInButton
