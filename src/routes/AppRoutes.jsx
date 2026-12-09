import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import PageLoader from '../components/common/PageLoader'
import ScrollToTop from '../components/common/ScrollToTop'
import ProtectedRoute from './ProtectedRoute'

const HomePage = lazy(() => import('../pages/public/HomePage'))
const PropertiesPage = lazy(() => import('../pages/public/PropertiesPage'))
const PropertyDetailPage = lazy(() => import('../pages/public/PropertyDetailPage'))
const ServicesPage = lazy(() => import('../pages/public/ServicesPage'))
const HowItWorksPage = lazy(() => import('../pages/public/HowItWorksPage'))
const AboutPage = lazy(() => import('../pages/public/AboutPage'))
const ContactPage = lazy(() => import('../pages/public/ContactPage'))
const ComparePage = lazy(() => import('../pages/public/ComparePage'))
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'))

const LoginPage = lazy(() => import('../pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'))

const ProfilePage = lazy(() => import('../pages/common/ProfilePage'))
const BuyerDashboardPage = lazy(() => import('../pages/buyer/BuyerDashboardPage'))
const SellerDashboardPage = lazy(() => import('../pages/seller/SellerDashboardPage'))
const PropertyFormPage = lazy(() => import('../pages/seller/PropertyFormPage'))
const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage'))

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/properties/:id" element={<PropertyDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/compare" element={<ComparePage />} />

            {/* Authentication */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Protected User & Role Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/dashboard"
              element={
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/properties/new"
              element={
                <ProtectedRoute allowedRoles={['seller']}>
                  <PropertyFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller/properties/edit/:id"
              element={
                <ProtectedRoute allowedRoles={['seller']}>
                  <PropertyFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default AppRoutes
