import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  ChevronDown,
  Heart,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Scale,
  User,
  X,
} from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../common/Button'
import { getDashboardPath, useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'

const PROPERTY_LINKS = [
  {
    label: 'Buy a Residence',
    to: '/properties?type=buy',
    description: 'Curated villas, penthouses & homes for sale',
    icon: Home,
  },
  {
    label: 'Rent a Residence',
    to: '/properties?type=rent',
    description: 'Architectural residences available to lease',
    icon: KeyRound,
  },
  {
    label: 'All Properties',
    to: '/properties',
    description: 'Explore our complete verified portfolio',
    icon: Building2,
  },
]

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [propertiesOpen, setPropertiesOpen] = useState(false)
  const [mobilePropertiesOpen, setMobilePropertiesOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const dropdownRef = useRef(null)
  const userMenuRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { currentUser, isAuthenticated, logout } = useAuth()
  const { compareIds, wishlistIds } = useMarketplace()
  const { toast } = useToast()

  const closeAllMenus = () => {
    setMobileOpen(false)
    setPropertiesOpen(false)
    setMobilePropertiesOpen(false)
    setUserMenuOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    closeAllMenus()
    toast.info('You have been signed out.')
    navigate('/')
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPropertiesOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setPropertiesOpen(false)
        setUserMenuOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const isPropertiesActive = pathname.startsWith('/properties')

  return (
    <header className="sticky top-0 z-50 border-b border-beige/70 bg-warm-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Logo />

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                isActive ? 'text-charcoal' : 'text-charcoal/70 hover:text-charcoal'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-charcoal"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Properties Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setPropertiesOpen(true)}
            onMouseLeave={() => setPropertiesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPropertiesOpen((prev) => !prev)}
              aria-expanded={propertiesOpen}
              aria-haspopup="true"
              className={`relative inline-flex cursor-pointer items-center gap-1.5 py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                isPropertiesActive
                  ? 'text-charcoal'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <span>Properties</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  propertiesOpen ? 'rotate-180' : ''
                }`}
              />
              {isPropertiesActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-charcoal"
                />
              )}
            </button>

            <AnimatePresence>
              {propertiesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute left-0 top-full pt-3"
                >
                  <div className="w-80 rounded-2xl border border-beige/90 bg-white p-2.5 shadow-xl">
                    {PROPERTY_LINKS.map(({ label, to, description, icon: Icon }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={closeAllMenus}
                        className="group flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-colors duration-200 hover:bg-warm-white"
                      >
                        <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-beige bg-warm-white/60 text-muted-olive transition-colors group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-warm-white">
                          <Icon size={16} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-charcoal transition-colors group-hover:text-muted-olive">
                            {label}
                          </div>
                          <div className="mt-0.5 text-xs leading-snug text-charcoal/65">
                            {description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-charcoal' : 'text-charcoal/70 hover:text-charcoal'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-charcoal"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {compareIds.length > 0 && (
            <Link
              to="/compare"
              title="Compare properties"
              className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-white px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal"
            >
              <Scale size={14} className="text-muted-olive" />
              <span>{compareIds.length}</span>
            </Link>
          )}

          {isAuthenticated && currentUser ? (
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-beige bg-white py-1.5 pr-3.5 pl-2 text-sm font-medium text-charcoal shadow-2xs transition-all hover:border-charcoal"
              >
                {currentUser.picture ? (
                  <img
                    src={currentUser.picture}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-charcoal text-xs font-semibold text-warm-white">
                    {currentUser.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                )}
                <span className="max-w-28 truncate">{currentUser.name}</span>
                <span className="rounded-full bg-warm-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-olive">
                  {currentUser.role}
                </span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    userMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full pt-2.5"
                  >
                    <div className="w-60 rounded-2xl border border-beige bg-white p-2 shadow-xl">
                      <Link
                        to={getDashboardPath(currentUser.role)}
                        onClick={closeAllMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-charcoal transition-colors hover:bg-warm-white"
                      >
                        <LayoutDashboard size={15} className="text-muted-olive" />
                        <span>Dashboard</span>
                      </Link>
                      {currentUser.role === 'buyer' && (
                        <Link
                          to="/buyer/dashboard"
                          onClick={closeAllMenus}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm text-charcoal transition-colors hover:bg-warm-white"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Heart size={15} className="text-muted-olive" />
                            <span>Wishlist</span>
                          </span>
                          <span className="rounded-full bg-warm-white px-2 py-0.5 text-xs font-semibold text-muted-olive">
                            {wishlistIds.length}
                          </span>
                        </Link>
                      )}
                      <Link
                        to="/profile"
                        onClick={closeAllMenus}
                        className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-charcoal transition-colors hover:bg-warm-white"
                      >
                        <User size={15} className="text-muted-olive" />
                        <span>My Profile</span>
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-1 flex w-full cursor-pointer items-center gap-2.5 rounded-xl border-t border-beige/70 px-3.5 py-2.5 text-left text-sm text-red-700 transition-colors hover:bg-red-50/60"
                      >
                        <LogOut size={15} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="primary" size="small">
                Login / Sign Up
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-beige bg-white p-2.5 text-charcoal transition-colors hover:border-charcoal lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-beige bg-warm-white lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6"
              aria-label="Mobile navigation"
            >
              <NavLink
                to="/"
                end
                onClick={closeAllMenus}
                className={({ isActive }) =>
                  `border-b border-beige/60 py-3 text-base font-medium ${
                    isActive ? 'text-charcoal' : 'text-charcoal/75'
                  }`
                }
              >
                Home
              </NavLink>

              <div className="border-b border-beige/60">
                <button
                  type="button"
                  onClick={() => setMobilePropertiesOpen((prev) => !prev)}
                  aria-expanded={mobilePropertiesOpen}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-base font-medium text-charcoal/80"
                >
                  <span>Properties</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${
                      mobilePropertiesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobilePropertiesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pb-3 pl-4"
                    >
                      <div className="flex flex-col gap-2 border-l border-beige pl-4">
                        {PROPERTY_LINKS.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={closeAllMenus}
                            className="py-1.5 text-sm text-charcoal/75 transition-colors hover:text-charcoal"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `border-b border-beige/60 py-3 text-base font-medium ${
                      isActive ? 'text-charcoal' : 'text-charcoal/75'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {compareIds.length > 0 && (
                <Link
                  to="/compare"
                  onClick={closeAllMenus}
                  className="flex items-center justify-between border-b border-beige/60 py-3 text-base font-medium text-charcoal/80"
                >
                  <span>Compare Properties</span>
                  <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-xs text-warm-white">
                    {compareIds.length}/3
                  </span>
                </Link>
              )}

              <div className="pt-5">
                {isAuthenticated && currentUser ? (
                  <div className="space-y-2.5 border-t border-beige pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-charcoal">
                        {currentUser.name}
                      </span>
                      <span className="rounded-full border border-beige bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-olive">
                        {currentUser.role}
                      </span>
                    </div>
                    <Link
                      to={getDashboardPath(currentUser.role)}
                      onClick={closeAllMenus}
                      className="block"
                    >
                      <Button variant="primary" size="medium" className="w-full">
                        Dashboard
                      </Button>
                    </Link>
                    <Link to="/profile" onClick={closeAllMenus} className="block">
                      <Button variant="secondary" size="medium" className="w-full">
                        My Profile
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="medium"
                      onClick={handleLogout}
                      className="w-full"
                    >
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <Link to="/login" onClick={closeAllMenus} className="block">
                    <Button variant="primary" size="medium" className="w-full">
                      Login / Sign Up
                    </Button>
                  </Link>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
