import { PROPERTIES } from './properties'

// Non-sensitive directory seed records for marketplace display (no passwords or auth secrets).
export const SEED_USERS = [
  {
    id: 'user-buyer-01',
    name: 'Aarav Mehta',
    email: 'buyer@estatehub.com',
    role: 'buyer',
    city: 'New Delhi',
    createdAt: '2026-10-15T09:30:00.000Z',
  },
  {
    id: 'user-seller-01',
    name: 'Kavya Kapoor',
    email: 'seller@estatehub.com',
    role: 'seller',
    city: 'Mumbai',
    createdAt: '2026-09-22T11:15:00.000Z',
  },
  {
    id: 'user-admin-01',
    name: 'EstateHub Admin',
    email: 'admin@estatehub.com',
    role: 'admin',
    city: 'New Delhi',
    createdAt: '2026-09-01T08:00:00.000Z',
  },
]

export const SEED_PROPERTIES = [
  ...PROPERTIES.map((item) => ({
    ...item,
    sellerId: 'user-seller-01',
    sellerName: 'Kavya Kapoor',
    approvalStatus: 'approved',
    availability: 'available',
  })),
  {
    id: 'eh-delhi-07',
    title: 'Vasant Vihar Garden Duplex',
    location: 'Block B, Vasant Vihar',
    city: 'New Delhi',
    price: 96000000,
    listingType: 'Buy',
    propertyType: 'Apartment',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3800,
    featured: false,
    listedAt: '2026-12-07',
    sellerId: 'user-seller-01',
    sellerName: 'Kavya Kapoor',
    approvalStatus: 'pending',
    availability: 'available',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    ],
    summary:
      'Quiet park-facing duplex with private terrace lawn and timber-framed living room.',
    description:
      'Newly submitted garden duplex in Vasant Vihar featuring a private landscaped terrace, three-side open ventilation, and bespoke stone finishes.',
    specifications: {
      yearBuilt: '2025',
      facing: 'North-East',
      furnishing: 'Semi-Furnished',
      floor: 'Ground & First',
      parking: '3 Covered Bays',
      possession: 'Ready to Move',
    },
    amenities: [
      'Private Terrace Lawn',
      'Dedicated Lift Lobby',
      '100% Power Backup',
      '24/7 Gated Security',
    ],
    locationHighlights:
      'Peaceful residential street in Vasant Vihar with quick access to Diplomatic Enclave and IGI Airport.',
  },
]

export const SEED_INQUIRIES = [
  {
    id: 'inq-01',
    propertyId: 'eh-delhi-01',
    propertyTitle: 'The Chanakyapuri Courtyard Residence',
    sellerId: 'user-seller-01',
    buyerId: 'user-buyer-01',
    fullName: 'Aarav Mehta',
    email: 'buyer@estatehub.com',
    phone: '+91 98110 22334',
    message:
      'I would like to schedule a private walkthrough this Friday afternoon and review floor dimensions.',
    status: 'scheduled',
    createdAt: '2026-12-05T10:20:00.000Z',
  },
  {
    id: 'inq-02',
    propertyId: 'eh-gurgaon-02',
    propertyTitle: 'Golf Course Road Sky Penthouse',
    sellerId: 'user-seller-01',
    buyerId: 'user-buyer-01',
    fullName: 'Aarav Mehta',
    email: 'buyer@estatehub.com',
    phone: '+91 98110 22334',
    message:
      'Could you share the carpet area breakdown and monthly maintenance details for the penthouse?',
    status: 'new',
    createdAt: '2026-12-07T14:45:00.000Z',
  },
]
