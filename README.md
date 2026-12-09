# EstateHub — Architectural Editorial Real Estate Marketplace

**Tagline:** *Find your place. Feel at home.*

EstateHub is a frontend real estate marketplace built with React, Vite, Tailwind CSS v4, React Router, Framer Motion, React Hook Form, Zod, date-fns, and Lucide React.

> **Frontend Demonstration Notice:** All authentication, user accounts, property listings, wishlists, comparisons, inquiries, and role-based permissions run locally in the browser using `localStorage` and `sessionStorage`. No backend, database, or external authentication service is connected; this setup is for local UI/UX demonstration only and is **not** production-secure.

---

## Design System

- **Theme:** Architectural Editorial
- **Palette:**
  - Warm White: `#F5F3EE`
  - Beige: `#DED8CC`
  - Charcoal: `#242522`
  - Muted Olive: `#777B68`
  - White: `#FFFFFF`
- **Typography:** `Playfair Display` (Headings) & `DM Sans` (Body)

---

## Implemented Features

### Milestone 1 — UI/UX & Public Marketplace Foundation
- **Design Tokens & Layout Shell:** Tailwind v4 `@theme` tokens (`src/index.css`), `Logo`, `Button`, responsive `Navbar`, `Footer` (with sample Indian contact details), and `MainLayout`.
- **Homepage (`/`):** Hero showcase, functional property search panel (navigating to `/properties` with URL query parameters), Featured Properties, Explore by Property Type, Why Choose EstateHub, How It Works, Editorial Lifestyle section, and Owner CTA.
- **Properties Listing (`/properties`):** Search bar, Buy/Rent selector, location/type/price/bedroom filters, collapsible Advanced Filters, URL query-parameter sync, sorting (`Newest`, `Price: Low to High`, `Price: High to Low`), and Grid/List view toggle powered by reusable `PropertyCard`.
- **Property Detail (`/properties/:id`):** Image gallery with clickable thumbnails, INR (`₹`) pricing, specifications, amenities, neighbourhood highlights, Similar Properties, wishlist & compare toggles, and validated Request Information form.
- **Public Pages:** `/services`, `/how-it-works`, `/about`, `/contact`, `/compare`, and `*` (`NotFoundPage`).

### Milestone 2 — Frontend Authentication, Profiles & Protected Routes
- **Storage & Seed Data:** `src/services/storageService.js` (`localStorage` / `sessionStorage` helpers) and `src/data/seedData.js`.
- **AuthContext (`src/context/AuthContext.jsx`):** Persistent login across page refreshes, registration restricted to **Buyer** or **Seller** (Admin cannot be registered publicly), profile editing, password updates, and `sessionStorage`-backed demo password reset flow.
- **Auth & Profile Pages:** `/login` (with one-click demo quick-fill), `/register`, `/forgot-password`, and `/profile` (protected).
- **Protected Role Routing & Global Feedback:** `ProtectedRoute` guarding `/profile`, `/buyer/dashboard`, `/seller/dashboard`, `/seller/properties/new`, `/seller/properties/edit/:id`, and `/admin/dashboard`; role-aware `Navbar`; `ToastContext` and `ConfirmDialog`.

### Milestone 3 — Complete Buyer, Seller & Admin Marketplace
- **MarketplaceContext (`src/context/MarketplaceContext.jsx`):** Centralized `localStorage` & `sessionStorage` state for properties, user-scoped wishlists, property comparison (up to 3), inquiries, and recently viewed properties. Only `approved` and `available` listings appear publicly.
- **Property Comparison (`/compare` & `CompareBar`):** Side-by-side comparison of up to 3 properties including price, INR/sq ft rate, dimensions, and specifications.
- **Buyer Dashboard (`/buyer/dashboard`):** KPI summary, Saved Wishlist, Submitted Inquiries with live seller status updates, Recently Viewed (`sessionStorage`), and profile/compare shortcuts.
- **Seller Dashboard (`/seller/dashboard`, `/seller/properties/new`, `/seller/properties/edit/:id`):** Add/edit/delete listings, local browser image uploads + curated presets, `sessionStorage` draft persistence, card preview, availability toggles (`available`, `inactive`, `sold`, `rented`), and Buyer Inquiries inbox with status updates.
- **Admin Dashboard (`/admin/dashboard`):** Overview KPIs, City & Marketplace Mix charts, Pending Approvals (approve/reject/inspect), All Properties management (search, filters, featured toggle, availability/approval updates, delete), Users management, and Inquiries overview.

### Milestone 4 — Final QA, UI/UX Transformation & Visual Storytelling
- **Performance & Code Splitting:** All 17 routes lazy-loaded with `React.lazy` + `Suspense` (`PageLoader.jsx`) and `ScrollToTop.jsx` with client-side route titles and meta descriptions.
- **SEO & Accessibility:** EstateHub monogram SVG favicon (`public/favicon.svg`), Open Graph metadata (`index.html`), skip-to-main-content link, `:focus-visible` outlines, `Escape` key dialog dismissal, and `<MotionConfig reducedMotion="user">`.
- **Advanced Animations & Storytelling:** Scroll progress bar, parallax backgrounds, scroll-linked zoom, `clip-path` reveals, animated counters (`MotionPrimitives.jsx`), draggable/swipeable horizontal galleries (`HorizontalGallery.jsx`), sticky Buyer Journey (`HowItWorksPage`), asymmetric collage (`AboutPage`), and redesigned `LoginPage` with architectural visual showcase.

---

## Demo Accounts (Local Testing)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Buyer** | `buyer@estatehub.com` | `Buyer@123` |
| **Seller** | `seller@estatehub.com` | `Seller@123` |
| **Admin** | `admin@estatehub.com` | `Admin@123` |

---

## Local Development

```bash
npm install
npm run dev
```

### Verification Scripts

```bash
npm run lint
npm run build
```
