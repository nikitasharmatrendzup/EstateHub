# EstateHub — Architectural Editorial Real Estate Marketplace

**Tagline:** *Find your place. Feel at home.*

EstateHub is a real estate marketplace built with React, Vite, Tailwind CSS v4, React Router, Framer Motion, React Hook Form, Zod, date-fns, Lucide React, **Google Identity Services (GIS)**, and **Vercel Serverless Functions** (`google-auth-library`).

---

## Architecture & Security

- **Authentication:** Official **Google Identity Services** (`accounts.google.com/gsi/client`) in the browser paired with server-side ID token verification in `api/auth/google.js` via `google-auth-library` (`OAuth2Client.verifyIdToken`).
- **Sessions:** HMAC-SHA256 signed **`HttpOnly; SameSite=Lax`** cookies (`Secure` in production) managed by `api/_lib/session.js`, restored via `GET /api/auth/session` and cleared via `POST /api/auth/logout`.
- **Roles:**
  - Public registration allows **Buyer** or **Seller** only.
  - **Admin** access is assigned exclusively on the server via the `ADMIN_EMAILS` environment variable and enforced on `GET /api/admin/overview`.
- **LocalStorage & SessionStorage:** Used strictly for non-sensitive marketplace data (wishlists, up to 3-property comparison, property listings, inquiries, recently viewed properties, and listing form drafts). No Google ID tokens, passwords, or session secrets are stored in browser storage.

> **Note on Persistence Without a Database:** User authentication sessions and profile updates are stored in signed `HttpOnly` cookies, while marketplace listings/inquiries/wishlists use browser `localStorage`. For multi-user shared database persistence across devices in production, a lightweight database (e.g., PostgreSQL / Neon / Turso) can be connected behind the `/api/*` layer.

---

## Environment Variables (`.env.example`)

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `VITE_GOOGLE_CLIENT_ID` | Frontend (Public) | Google OAuth 2.0 Web Client ID |
| `GOOGLE_CLIENT_ID` | Backend (Serverless) | Same Google OAuth 2.0 Web Client ID for token verification |
| `SESSION_SECRET` | Backend (Secret) | Long random secret used to sign `HttpOnly` cookies |
| `ADMIN_EMAILS` | Backend (Serverless) | Comma-separated Google emails granted Admin role |

---

## Local Development & Vercel Deployment

1. Copy `.env.example` to `.env` (never commit `.env`) and fill in your values.
2. In **Google Cloud Console → APIs & Services → Credentials**, create an **OAuth 2.0 Client ID (Web application)** and add both `http://localhost:5173` (or `http://localhost:3000` for `vercel dev`) and your Vercel production URL under **Authorized JavaScript origins**.
3. Run locally with Vercel CLI (so `/api/*` serverless routes run alongside Vite):
   ```bash
   npm install
   npx vercel dev
   ```
4. Verify lint & production build:
   ```bash
   npm run lint
   npm run build
   ```
