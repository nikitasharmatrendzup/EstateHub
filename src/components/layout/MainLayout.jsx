import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CompareBar from '../property/CompareBar'

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-warm-white text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-warm-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children ?? <Outlet />}
      </main>
      <CompareBar />
      <Footer />
    </div>
  )
}

export default MainLayout
