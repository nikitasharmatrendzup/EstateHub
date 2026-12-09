export const formatINRPrice = (price, listingType = 'Buy') => {
  if (typeof price !== 'number' || Number.isNaN(price)) return 'Price on Request'

  if (listingType === 'Rent') {
    if (price >= 100000) {
      const lakhs = (price / 100000).toFixed(2).replace(/\.00$/, '')
      return `₹${lakhs} Lakh / mo`
    }
    return `₹${price.toLocaleString('en-IN')} / mo`
  }

  if (price >= 10000000) {
    const crores = (price / 10000000).toFixed(2).replace(/\.00$/, '')
    return `₹${crores} Cr`
  }

  if (price >= 100000) {
    const lakhs = (price / 100000).toFixed(2).replace(/\.00$/, '')
    return `₹${lakhs} Lakh`
  }

  return `₹${price.toLocaleString('en-IN')}`
}

export const PROPERTIES = [
  {
    id: 'eh-delhi-01',
    title: 'The Chanakyapuri Courtyard Residence',
    location: 'Chanakyapuri',
    city: 'New Delhi',
    price: 185000000,
    listingType: 'Buy',
    propertyType: 'Independent House',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6200,
    featured: true,
    listedAt: '2026-11-28',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'Sunlit limestone facade with private landscaped courtyard and double-height living gallery.',
    description:
      'Set along a quiet, tree-lined avenue in Chanakyapuri, this standalone architectural residence balances monumental limestone proportions with warm timber interiors. A central landscaped courtyard draws natural light deep into the double-height living pavilion, formal dining hall, and private library.',
    specifications: {
      yearBuilt: '2024',
      facing: 'North-East',
      furnishing: 'Semi-Furnished',
      floor: 'Ground + 2 Levels',
      parking: '4 Covered Bays',
      possession: 'Ready to Move',
    },
    amenities: [
      'Private Landscaped Courtyard',
      'Double-Height Living Gallery',
      'Home Theatre & Study',
      '24/7 Perimeter Security',
      'Full Power Backup',
      'Staff Quarters',
    ],
    locationHighlights:
      'Located in New Delhi’s diplomatic enclave, minutes from Nehru Park, embassies, and premier cultural clubs.',
  },
  {
    id: 'eh-gurgaon-02',
    title: 'Golf Course Road Sky Penthouse',
    location: 'DLF Phase V, Golf Course Road',
    city: 'Gurgaon',
    price: 112000000,
    listingType: 'Buy',
    propertyType: 'Penthouse',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4850,
    featured: true,
    listedAt: '2026-12-02',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'Panoramic Aravalli views from a wrap-around terrace with bespoke Italian marble interiors.',
    description:
      'Occupying the crown of a low-density residential tower on Golf Course Road, this duplex penthouse offers uninterrupted views of the Aravalli greens and the championship golf course. Designed with acoustic glazing, a private wrap-around sky deck, and bespoke Italian marble flooring.',
    specifications: {
      yearBuilt: '2025',
      facing: 'East',
      furnishing: 'Fully Furnished',
      floor: '28th & 29th Floor',
      parking: '3 Covered Bays',
      possession: 'Ready to Move',
    },
    amenities: [
      'Private Wrap-Around Sky Deck',
      'Private Elevator Lobby',
      'Temperature-Controlled Pool Access',
      'Concierge & Valet Service',
      'Smart Climate Automation',
      'Clubhouse & Spa Access',
    ],
    locationHighlights:
      'Direct access to Golf Course Road rapid metro, fine-dining hubs, and international corporate campuses.',
  },
  {
    id: 'eh-mumbai-03',
    title: 'Worli Sea-Facing Atelier',
    location: 'Worli Sea Face',
    city: 'Mumbai',
    price: 375000,
    listingType: 'Rent',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 2650,
    featured: true,
    listedAt: '2026-12-04',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    ],
    summary:
      'Minimalist coastal residence featuring floor-to-ceiling glazing and private elevator foyer.',
    description:
      'Framed by the Arabian Sea along Worli Sea Face, this curated three-bedroom apartment pairs gallery-white walls with brushed brass accents and wide-plank oak floors. Ideal for executives and families seeking serene coastal light with effortless access to South Mumbai and BKC.',
    specifications: {
      yearBuilt: '2023',
      facing: 'West (Sea View)',
      furnishing: 'Fully Furnished',
      floor: '19th Floor',
      parking: '2 Covered Bays',
      possession: 'Immediate Lease',
    },
    amenities: [
      'Panoramic Arabian Sea Views',
      'Private Elevator Foyer',
      'Fitness Studio & Lap Pool',
      '24/7 Concierge Desk',
      'Modular European Kitchen',
      'High-Speed Fiber Readiness',
    ],
    locationHighlights:
      'Positioned along Worli Sea Face with swift connectivity to the Bandra-Worli Sea Link and Coastal Road.',
  },
  {
    id: 'eh-bangalore-04',
    title: 'Indiranagar Teakwood Villa',
    location: '100 Feet Road, Indiranagar',
    city: 'Bangalore',
    price: 78000000,
    listingType: 'Buy',
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4100,
    featured: true,
    listedAt: '2026-11-20',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'Contemporary tropical modernism framed by mature canopy trees and a cantilevered deck.',
    description:
      'Tucked into a quiet residential pocket off 100 Feet Road in Indiranagar, this bespoke villa celebrates Bangalore’s temperate climate through shaded verandahs, reclaimed Burma teak louvres, and seamless indoor-outdoor entertaining decks.',
    specifications: {
      yearBuilt: '2024',
      facing: 'North',
      furnishing: 'Semi-Furnished',
      floor: 'Ground + 1 Level',
      parking: '3 Covered Bays',
      possession: 'Ready to Move',
    },
    amenities: [
      'Cantilevered Garden Deck',
      'Solar Water & Rainwater Harvesting',
      'Private Plunge Pool',
      'Reclaimed Teakwood Millwork',
      'EV Charging Bay',
      'Video Intercom & Security',
    ],
    locationHighlights:
      'Walkable to Indiranagar’s boutique cafes, parks, and metro station, with a calm residential buffer.',
  },
  {
    id: 'eh-noida-05',
    title: 'Sector 44 Parkview Residence',
    location: 'Sector 44',
    city: 'Noida',
    price: 165000,
    listingType: 'Rent',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2350,
    featured: false,
    listedAt: '2026-12-01',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'Quiet corner apartment overlooking botanical greens with warm oak millwork throughout.',
    description:
      'A thoughtfully proportioned corner residence in Sector 44, Noida, featuring wrap-around balconies that open onto mature parkland. Designed for effortless family living with generous storage, natural cross-ventilation, and serene neutral finishes.',
    specifications: {
      yearBuilt: '2022',
      facing: 'South-East',
      furnishing: 'Semi-Furnished',
      floor: '11th Floor',
      parking: '2 Covered Bays',
      possession: 'Immediate Lease',
    },
    amenities: [
      'Botanical Park Views',
      'Wrap-Around Balconies',
      'Clubhouse & Tennis Court',
      '100% Power Backup',
      'Gated Community',
      'Children’s Play Lawn',
    ],
    locationHighlights:
      'Minutes from Botanical Garden Metro, DND Flyway, and leading schools in central Noida.',
  },
  {
    id: 'eh-pune-06',
    title: 'Koregaon Park Pavilion Villa',
    location: 'Lane 7, Koregaon Park',
    city: 'Pune',
    price: 64000000,
    listingType: 'Buy',
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4500,
    featured: true,
    listedAt: '2026-12-06',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    ],
    summary:
      'Indoor-outdoor sanctuary with a reflection pool, natural stone walls, and private study.',
    description:
      'Nestled under the banyan canopy of Lane 7 in Koregaon Park, this pavilion-style villa pairs basalt stone walls with expansive glass sliders opening onto a tranquil reflection pool. Built for unhurried living with a dedicated garden studio.',
    specifications: {
      yearBuilt: '2025',
      facing: 'East',
      furnishing: 'Unfurnished',
      floor: 'Ground + 1 Level',
      parking: '3 Covered Bays',
      possession: 'Ready to Move',
    },
    amenities: [
      'Reflection Pool & Sun Deck',
      'Detached Garden Study',
      'Natural Basalt Stone Facade',
      'Acoustic Double Glazing',
      'Landscaped Perimeter',
      'Smart Security System',
    ],
    locationHighlights:
      'Set in Pune’s most prestigious tree-lined enclave, close to Osho Teerth Park, galleries, and Kalyani Nagar.',
  },
]
