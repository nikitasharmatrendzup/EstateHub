import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { SEED_INQUIRIES, SEED_PROPERTIES } from '../data/seedData'
import {
  getLocalItem,
  getSessionItem,
  setLocalItem,
  setSessionItem,
} from '../services/storageService'
import { useAuth } from './AuthContext'

const PROPERTIES_KEY = 'estatehub_properties'
const WISHLISTS_KEY = 'estatehub_wishlists'
const COMPARE_KEY = 'estatehub_compare'
const INQUIRIES_KEY = 'estatehub_inquiries'
const RECENT_VIEWS_KEY = 'estatehub_recent_views'

const MAX_COMPARE = 3
const MAX_RECENT = 6

const MarketplaceContext = createContext(null)

const initArray = (key, seed) => {
  const stored = getLocalItem(key, null)
  if (Array.isArray(stored) && stored.length > 0) return stored
  setLocalItem(key, seed)
  return seed
}

export const MarketplaceProvider = ({ children }) => {
  const { currentUser } = useAuth()

  const [properties, setProperties] = useState(() =>
    initArray(PROPERTIES_KEY, SEED_PROPERTIES),
  )
  const [wishlistsByUser, setWishlistsByUser] = useState(() =>
    getLocalItem(WISHLISTS_KEY, {}),
  )
  const [compareIds, setCompareIds] = useState(() => {
    const stored = getLocalItem(COMPARE_KEY, [])
    return Array.isArray(stored) ? stored.slice(0, MAX_COMPARE) : []
  })
  const [inquiries, setInquiries] = useState(() =>
    initArray(INQUIRIES_KEY, SEED_INQUIRIES),
  )
  const [recentIds, setRecentIds] = useState(() => {
    const stored = getSessionItem(RECENT_VIEWS_KEY, [])
    return Array.isArray(stored) ? stored : []
  })

  const wishlistOwnerKey = currentUser?.id || 'guest'

  const persistProperties = useCallback((next) => {
    setProperties(next)
    setLocalItem(PROPERTIES_KEY, next)
  }, [])

  const publicProperties = useMemo(
    () =>
      properties.filter(
        (p) => p.approvalStatus === 'approved' && p.availability === 'available',
      ),
    [properties],
  )

  const wishlistIds = useMemo(
    () => wishlistsByUser[wishlistOwnerKey] || [],
    [wishlistsByUser, wishlistOwnerKey],
  )

  const wishlistProperties = useMemo(
    () => publicProperties.filter((p) => wishlistIds.includes(p.id)),
    [publicProperties, wishlistIds],
  )

  const isWishlisted = useCallback(
    (propertyId) => wishlistIds.includes(propertyId),
    [wishlistIds],
  )

  const toggleWishlist = useCallback(
    (propertyId) => {
      const current = wishlistsByUser[wishlistOwnerKey] || []
      const exists = current.includes(propertyId)
      const nextList = exists
        ? current.filter((id) => id !== propertyId)
        : [...current, propertyId]

      const nextMap = { ...wishlistsByUser, [wishlistOwnerKey]: nextList }
      setWishlistsByUser(nextMap)
      setLocalItem(WISHLISTS_KEY, nextMap)
      return !exists
    },
    [wishlistsByUser, wishlistOwnerKey],
  )

  const compareProperties = useMemo(
    () => properties.filter((p) => compareIds.includes(p.id)),
    [properties, compareIds],
  )

  const isCompared = useCallback(
    (propertyId) => compareIds.includes(propertyId),
    [compareIds],
  )

  const toggleCompare = useCallback(
    (propertyId) => {
      if (compareIds.includes(propertyId)) {
        const next = compareIds.filter((id) => id !== propertyId)
        setCompareIds(next)
        setLocalItem(COMPARE_KEY, next)
        return { ok: true, added: false }
      }

      if (compareIds.length >= MAX_COMPARE) {
        return {
          ok: false,
          error: `You can compare up to ${MAX_COMPARE} properties at a time.`,
        }
      }

      const next = [...compareIds, propertyId]
      setCompareIds(next)
      setLocalItem(COMPARE_KEY, next)
      return { ok: true, added: true }
    },
    [compareIds],
  )

  const clearCompare = useCallback(() => {
    setCompareIds([])
    setLocalItem(COMPARE_KEY, [])
  }, [])

  const recordPropertyView = useCallback((propertyId) => {
    setRecentIds((prev) => {
      const next = [propertyId, ...prev.filter((id) => id !== propertyId)].slice(
        0,
        MAX_RECENT,
      )
      setSessionItem(RECENT_VIEWS_KEY, next)
      return next
    })
  }, [])

  const recentProperties = useMemo(
    () =>
      recentIds
        .map((id) => publicProperties.find((p) => p.id === id))
        .filter(Boolean),
    [recentIds, publicProperties],
  )

  const submitInquiry = useCallback(
    ({ propertyId, fullName, email, phone, message }) => {
      const targetProperty = properties.find((p) => p.id === propertyId)
      if (!targetProperty) {
        return { ok: false, error: 'Property not found.' }
      }

      const newInquiry = {
        id: `inq-${Date.now()}`,
        propertyId: targetProperty.id,
        propertyTitle: targetProperty.title,
        sellerId: targetProperty.sellerId || 'user-seller-01',
        buyerId: currentUser?.id || null,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        status: 'new',
        createdAt: new Date().toISOString(),
      }

      const next = [newInquiry, ...inquiries]
      setInquiries(next)
      setLocalItem(INQUIRIES_KEY, next)
      return { ok: true, inquiry: newInquiry }
    },
    [properties, currentUser, inquiries],
  )

  const updateInquiryStatus = useCallback(
    (inquiryId, status) => {
      const next = inquiries.map((inq) =>
        inq.id === inquiryId ? { ...inq, status } : inq,
      )
      setInquiries(next)
      setLocalItem(INQUIRIES_KEY, next)
    },
    [inquiries],
  )

  const addProperty = useCallback(
    (data) => {
      const newProperty = {
        ...data,
        id: `eh-${Date.now()}`,
        sellerId: currentUser?.id || 'user-seller-01',
        sellerName: currentUser?.name || 'Property Owner',
        approvalStatus: 'pending',
        availability: 'available',
        featured: false,
        listedAt: new Date().toISOString().slice(0, 10),
      }
      const next = [newProperty, ...properties]
      persistProperties(next)
      return newProperty
    },
    [currentUser, properties, persistProperties],
  )

  const updateProperty = useCallback(
    (propertyId, updates) => {
      const next = properties.map((p) =>
        p.id === propertyId ? { ...p, ...updates } : p,
      )
      persistProperties(next)
    },
    [properties, persistProperties],
  )

  const deleteProperty = useCallback(
    (propertyId) => {
      const next = properties.filter((p) => p.id !== propertyId)
      persistProperties(next)

      const nextCompare = compareIds.filter((id) => id !== propertyId)
      setCompareIds(nextCompare)
      setLocalItem(COMPARE_KEY, nextCompare)
    },
    [properties, persistProperties, compareIds],
  )

  const setPropertyApproval = useCallback(
    (propertyId, approvalStatus) => {
      updateProperty(propertyId, { approvalStatus })
    },
    [updateProperty],
  )

  const setPropertyAvailability = useCallback(
    (propertyId, availability) => {
      updateProperty(propertyId, { availability })
    },
    [updateProperty],
  )

  const togglePropertyFeatured = useCallback(
    (propertyId) => {
      const target = properties.find((p) => p.id === propertyId)
      if (!target) return
      updateProperty(propertyId, { featured: !target.featured })
    },
    [properties, updateProperty],
  )

  const value = useMemo(
    () => ({
      properties,
      publicProperties,
      wishlistIds,
      wishlistProperties,
      isWishlisted,
      toggleWishlist,
      compareIds,
      compareProperties,
      isCompared,
      toggleCompare,
      clearCompare,
      recentProperties,
      recordPropertyView,
      inquiries,
      submitInquiry,
      updateInquiryStatus,
      addProperty,
      updateProperty,
      deleteProperty,
      setPropertyApproval,
      setPropertyAvailability,
      togglePropertyFeatured,
    }),
    [
      properties,
      publicProperties,
      wishlistIds,
      wishlistProperties,
      isWishlisted,
      toggleWishlist,
      compareIds,
      compareProperties,
      isCompared,
      toggleCompare,
      clearCompare,
      recentProperties,
      recordPropertyView,
      inquiries,
      submitInquiry,
      updateInquiryStatus,
      addProperty,
      updateProperty,
      deleteProperty,
      setPropertyApproval,
      setPropertyAvailability,
      togglePropertyFeatured,
    ],
  )

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMarketplace = () => {
  const context = useContext(MarketplaceContext)
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider')
  }
  return context
}
