import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Eye, ImagePlus, Save, Trash2, Upload } from 'lucide-react'
import Button from '../../components/common/Button'
import { formatINRPrice } from '../../data/properties'
import { useAuth } from '../../context/AuthContext'
import { useMarketplace } from '../../context/MarketplaceContext'
import { useToast } from '../../context/ToastContext'
import {
  getSessionItem,
  removeSessionItem,
  setSessionItem,
} from '../../services/storageService'

const DRAFT_KEY = 'estatehub_seller_draft'

const CURATED_PHOTOS = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
]

const propertySchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters.'),
  location: z.string().trim().min(2, 'Please enter the neighbourhood/locality.'),
  city: z.string().trim().min(2, 'Please select or enter a city.'),
  listingType: z.enum(['Buy', 'Rent']),
  propertyType: z.enum(['Apartment', 'Villa', 'Penthouse', 'Independent House']),
  price: z.coerce.number().positive('Price must be greater than 0.'),
  bedrooms: z.coerce.number().int().min(1).max(15),
  bathrooms: z.coerce.number().int().min(1).max(15),
  areaSqFt: z.coerce.number().int().min(200, 'Area must be at least 200 sq ft.'),
  summary: z.string().trim().min(15, 'Add a concise 1-sentence summary.'),
  description: z
    .string()
    .trim()
    .min(30, 'Description must be at least 30 characters.'),
  facing: z.string().trim().min(2, 'Specify orientation/facing.'),
  furnishing: z.enum(['Fully Furnished', 'Semi-Furnished', 'Unfurnished']),
  floor: z.string().trim().min(1, 'Specify floor or levels.'),
  parking: z.string().trim().min(1, 'Specify parking details.'),
  possession: z.string().trim().min(2, 'Specify possession status.'),
  yearBuilt: z.string().trim().min(4, 'Enter year built.'),
  amenitiesText: z.string().trim().min(3, 'List at least one amenity.'),
  locationHighlights: z
    .string()
    .trim()
    .min(10, 'Add neighbourhood highlights.'),
})

const PropertyFormPage = () => {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { properties, addProperty, updateProperty } = useMarketplace()
  const { toast } = useToast()

  const existing = isEdit ? properties.find((p) => p.id === id) : null
  const draft = !isEdit ? getSessionItem(DRAFT_KEY, null) : null

  const [images, setImages] = useState(() => {
    if (existing?.gallery?.length) return existing.gallery
    if (existing?.image) return [existing.image]
    if (draft?.images?.length) return draft.images
    return [CURATED_PHOTOS[0]]
  })
  const [showPreview, setShowPreview] = useState(false)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: existing?.title || draft?.title || '',
      location: existing?.location || draft?.location || '',
      city: existing?.city || draft?.city || 'New Delhi',
      listingType: existing?.listingType || draft?.listingType || 'Buy',
      propertyType: existing?.propertyType || draft?.propertyType || 'Apartment',
      price: existing?.price || draft?.price || '',
      bedrooms: existing?.bedrooms || draft?.bedrooms || 3,
      bathrooms: existing?.bathrooms || draft?.bathrooms || 3,
      areaSqFt: existing?.areaSqFt || draft?.areaSqFt || 2400,
      summary: existing?.summary || draft?.summary || '',
      description: existing?.description || draft?.description || '',
      facing: existing?.specifications?.facing || draft?.facing || 'North-East',
      furnishing:
        existing?.specifications?.furnishing ||
        draft?.furnishing ||
        'Semi-Furnished',
      floor: existing?.specifications?.floor || draft?.floor || '4th Floor',
      parking:
        existing?.specifications?.parking || draft?.parking || '2 Covered Bays',
      possession:
        existing?.specifications?.possession ||
        draft?.possession ||
        'Ready to Move',
      yearBuilt: existing?.specifications?.yearBuilt || draft?.yearBuilt || '2025',
      amenitiesText:
        existing?.amenities?.join(', ') ||
        draft?.amenitiesText ||
        '24/7 Security, Power Backup, Private Terrace',
      locationHighlights:
        existing?.locationHighlights || draft?.locationHighlights || '',
    },
  })

  if (isEdit && (!existing || existing.sellerId !== currentUser?.id)) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-charcoal">
          Listing Not Available for Editing
        </h1>
        <p className="mt-3 text-sm text-charcoal/75">
          This listing could not be found or belongs to another seller account.
        </p>
        <div className="mt-6">
          <Link to="/seller/dashboard">
            <Button variant="primary" size="medium" className="cursor-pointer">
              Back to Seller Dashboard
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || [])
    files.forEach((file) => {
      if (file.size > 1.5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds 1.5 MB browser storage limit.`)
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result].slice(0, 6))
        }
      }
      reader.readAsDataURL(file)
    })
    event.target.value = ''
  }

  const addPresetPhoto = (url) => {
    if (images.includes(url)) return
    setImages((prev) => [...prev, url].slice(0, 6))
  }

  const removeImage = (idx) => {
    if (images.length <= 1) {
      toast.error('At least one property image is required.')
      return
    }
    setImages((prev) => prev.filter((_, i) => i !== idx))
  }

  const saveDraft = () => {
    if (isEdit) return
    setSessionItem(DRAFT_KEY, { ...getValues(), images })
  }

  const onSubmit = (data) => {
    const amenities = data.amenitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const payload = {
      title: data.title,
      location: data.location,
      city: data.city,
      listingType: data.listingType,
      propertyType: data.propertyType,
      price: Number(data.price),
      bedrooms: Number(data.bedrooms),
      bathrooms: Number(data.bathrooms),
      areaSqFt: Number(data.areaSqFt),
      summary: data.summary,
      description: data.description,
      image: images[0],
      gallery: images,
      specifications: {
        yearBuilt: data.yearBuilt,
        facing: data.facing,
        furnishing: data.furnishing,
        floor: data.floor,
        parking: data.parking,
        possession: data.possession,
      },
      amenities,
      locationHighlights: data.locationHighlights,
    }

    if (isEdit) {
      updateProperty(existing.id, payload)
      toast.success('Listing updated.')
    } else {
      addProperty(payload)
      removeSessionItem(DRAFT_KEY)
      toast.success('Listing submitted for Admin approval.')
    }

    navigate('/seller/dashboard')
  }

  const previewValues = getValues()

  return (
    <section className="mx-auto max-w-5xl px-6 py-14 sm:py-20 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige pb-6">
        <div>
          <Link
            to="/seller/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive hover:text-charcoal"
          >
            <ArrowLeft size={14} />
            <span>Back to Seller Dashboard</span>
          </Link>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            {isEdit ? 'Edit Property Listing' : 'Add New Property Listing'}
          </h1>
        </div>

        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={() => setShowPreview((p) => !p)}
          className="cursor-pointer"
        >
          <Eye size={15} />
          <span>{showPreview ? 'Hide Preview' : 'Preview Card'}</span>
        </Button>
      </div>

      {showPreview && (
        <div className="mt-8 rounded-2xl border border-beige bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-olive">
            Live Listing Preview
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12">
            <img
              src={images[0]}
              alt="Preview"
              className="aspect-[4/3] w-full object-cover md:col-span-5"
            />
            <div className="md:col-span-7">
              <span className="bg-charcoal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-white">
                For {previewValues.listingType}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-charcoal">
                {previewValues.title || 'Untitled Residence'}
              </h2>
              <p className="mt-1 text-sm text-charcoal/70">
                {previewValues.location || 'Locality'}, {previewValues.city}
              </p>
              <p className="mt-3 font-serif text-2xl font-medium text-charcoal">
                {previewValues.price
                  ? formatINRPrice(
                      Number(previewValues.price),
                      previewValues.listingType,
                    )
                  : '₹0'}
              </p>
              <p className="mt-3 text-sm text-charcoal/75">
                {previewValues.summary || 'Property summary will appear here.'}
              </p>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={saveDraft}
        noValidate
        className="mt-10 space-y-8 rounded-2xl border border-beige bg-white p-6 shadow-xs sm:p-10"
      >
        {/* Basic Info */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="prop-title"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Property Title
            </label>
            <input
              id="prop-title"
              type="text"
              placeholder="e.g., The Jor Bagh Limestone Residence"
              {...register('title')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-700">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="prop-listing-type"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Listing Purpose
            </label>
            <select
              id="prop-listing-type"
              {...register('listingType')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="Buy">For Sale (Buy)</option>
              <option value="Rent">For Rent</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-type"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Property Type
            </label>
            <select
              id="prop-type"
              {...register('propertyType')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Independent House">Independent House</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-location"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Locality / Neighbourhood
            </label>
            <input
              id="prop-location"
              type="text"
              placeholder="e.g., Jor Bagh"
              {...register('location')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-700">
                {errors.location.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="prop-city"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              City
            </label>
            <select
              id="prop-city"
              {...register('city')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="New Delhi">New Delhi</option>
              <option value="Gurgaon">Gurgaon</option>
              <option value="Noida">Noida</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-price"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Price in INR (₹)
            </label>
            <input
              id="prop-price"
              type="number"
              placeholder="e.g., 85000000"
              {...register('price')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-red-700">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="prop-area"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Area (sq ft)
            </label>
            <input
              id="prop-area"
              type="number"
              {...register('areaSqFt')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.areaSqFt && (
              <p className="mt-1 text-xs text-red-700">
                {errors.areaSqFt.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="prop-beds"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Bedrooms
            </label>
            <input
              id="prop-beds"
              type="number"
              {...register('bedrooms')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="prop-baths"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Bathrooms
            </label>
            <input
              id="prop-baths"
              type="number"
              {...register('bathrooms')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
          </div>
        </div>

        {/* Images */}
        <div className="border-t border-beige pt-8">
          <h2 className="font-serif text-xl font-semibold text-charcoal">
            Property Photography (Up to 6 images)
          </h2>
          <p className="mt-1 text-xs text-charcoal/70">
            Upload local images (stored in browser LocalStorage, max 1.5 MB each) or
            pick from curated architectural presets.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 border border-charcoal bg-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-warm-white hover:bg-muted-olive hover:border-muted-olive">
              <Upload size={15} />
              <span>Upload Images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {CURATED_PHOTOS.map((url, i) => (
              <button
                key={url}
                type="button"
                onClick={() => addPresetPhoto(url)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-beige bg-warm-white/60 px-3 py-2 text-xs text-charcoal hover:border-charcoal"
              >
                <ImagePlus size={14} className="text-muted-olive" />
                <span>Preset {i + 1}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {images.map((src, idx) => (
              <div
                key={`${src.slice(0, 32)}-${idx}`}
                className="relative aspect-[4/3] overflow-hidden border border-beige"
              >
                <img
                  src={src}
                  alt={`Property upload ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
                {idx === 0 && (
                  <span className="absolute bottom-2 left-2 bg-charcoal/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-white">
                    Cover
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  className="absolute top-2 right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center bg-charcoal/85 text-warm-white hover:bg-red-700"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Descriptions & Specs */}
        <div className="space-y-5 border-t border-beige pt-8">
          <div>
            <label
              htmlFor="prop-summary"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Short Summary
            </label>
            <input
              id="prop-summary"
              type="text"
              {...register('summary')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.summary && (
              <p className="mt-1 text-xs text-red-700">{errors.summary.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="prop-description"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Full Architectural Description
            </label>
            <textarea
              id="prop-description"
              rows={4}
              {...register('description')}
              className="mt-1.5 w-full resize-none border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-700">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="prop-furnishing"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Furnishing
              </label>
              <select
                id="prop-furnishing"
                {...register('furnishing')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              >
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="prop-facing"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Facing
              </label>
              <input
                id="prop-facing"
                type="text"
                {...register('facing')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="prop-year"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Year Built
              </label>
              <input
                id="prop-year"
                type="text"
                {...register('yearBuilt')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="prop-floor"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Floor / Levels
              </label>
              <input
                id="prop-floor"
                type="text"
                {...register('floor')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="prop-parking"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Parking
              </label>
              <input
                id="prop-parking"
                type="text"
                {...register('parking')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="prop-possession"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
              >
                Possession
              </label>
              <input
                id="prop-possession"
                type="text"
                {...register('possession')}
                className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prop-amenities"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Amenities (comma-separated)
            </label>
            <input
              id="prop-amenities"
              type="text"
              {...register('amenitiesText')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="prop-highlights"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
            >
              Neighbourhood Highlights
            </label>
            <input
              id="prop-highlights"
              type="text"
              {...register('locationHighlights')}
              className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
            />
            {errors.locationHighlights && (
              <p className="mt-1 text-xs text-red-700">
                {errors.locationHighlights.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-4 border-t border-beige pt-6">
          <Link to="/seller/dashboard">
            <Button type="button" variant="outline" size="large" className="cursor-pointer">
              Cancel
            </Button>
          </Link>
          <Button type="submit" variant="primary" size="large" className="cursor-pointer">
            <Save size={16} />
            <span>{isEdit ? 'Save Changes' : 'Submit for Approval'}</span>
          </Button>
        </div>
      </form>
    </section>
  )
}

export default PropertyFormPage
