
import { MotionConfig } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import { MarketplaceProvider } from './context/MarketplaceContext'
import { ToastProvider } from './context/ToastContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <MarketplaceProvider>
            <AppRoutes />
          </MarketplaceProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  )
}

export default App
