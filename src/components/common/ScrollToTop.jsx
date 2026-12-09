import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ROUTE_META = [
  {
    match: (p) => p === '/',
    title: 'EstateHub | Find Your Place. Feel at Home.',
    description:
      'Discover architecturally distinguished residences, villas, penthouses, and apartments across India on EstateHub.',
  },
  {
    match: (p) => p === '/properties',
    title: 'Properties | EstateHub',
    description:
      'Search and filter verified apartments, villas, penthouses, and independent houses across New Delhi, Gurgaon, Noida, Mumbai, Bangalore, and Pune.',
  },
  {
    match: (p) => p.startsWith('/properties/'),
    title: 'Property Details | EstateHub',
    description:
      'Explore architectural specifications, photography, amenities, and neighbourhood highlights on EstateHub.',
  },
  {
    match: (p) => p === '/services',
    title: 'Services | EstateHub',
    description:
      'Property buying assistance, selling support, valuation guidance, and personalised advisory on EstateHub.',
  },
  {
    match: (p) => p === '/how-it-works',
    title: 'How It Works | EstateHub',
    description:
      'Learn how buyers discover and acquire homes and how property owners list and sell on EstateHub.',
  },
  {
    match: (p) => p === '/about',
    title: 'About Us | EstateHub',
    description:
      'Our architectural editorial approach to transparent, trustworthy residential real estate in India.',
  },
  {
    match: (p) => p === '/contact',
    title: 'Contact | EstateHub',
    description:
      'Connect with EstateHub in New Delhi or send an inquiry about buying or listing a property.',
  },
  {
    match: (p) => p === '/compare',
    title: 'Compare Properties | EstateHub',
    description:
      'Compare up to three selected residences side by side on price, area, specifications, and amenities.',
  },
  {
    match: (p) => p === '/login',
    title: 'Sign In | EstateHub',
    description: 'Sign in to your EstateHub Buyer, Seller, or Admin workspace.',
  },
  {
    match: (p) => p === '/register',
    title: 'Create Account | EstateHub',
    description: 'Register a Buyer or Seller account on EstateHub.',
  },
  {
    match: (p) => p === '/forgot-password',
    title: 'Reset Password | EstateHub',
    description: 'Reset your EstateHub demonstration account password.',
  },
  {
    match: (p) => p === '/profile',
    title: 'Account Profile | EstateHub',
    description: 'Manage your EstateHub profile details and password.',
  },
  {
    match: (p) => p.startsWith('/buyer'),
    title: 'Buyer Workspace | EstateHub',
    description: 'Manage your saved wishlist, comparisons, and property inquiries.',
  },
  {
    match: (p) => p.startsWith('/seller'),
    title: 'Seller Workspace | EstateHub',
    description: 'Create, edit, preview, and manage your property listings and buyer inquiries.',
  },
  {
    match: (p) => p.startsWith('/admin'),
    title: 'Admin Console | EstateHub',
    description: 'Review listing approvals, manage properties, users, and inquiries on EstateHub.',
  },
]

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    const matched = ROUTE_META.find((entry) => entry.match(pathname))
    document.title = matched
      ? matched.title
      : 'Page Not Found | EstateHub'

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && matched) {
      metaDesc.setAttribute('content', matched.description)
    }
  }, [pathname])

  return null
}

export default ScrollToTop
