import { Link, Navigate, useLocation } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import Button from '../components/common/Button'
import PageLoader from '../components/common/PageLoader'
import { getDashboardPath, useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser, isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <PageLoader />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return (
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-beige bg-white text-muted-olive">
          <ShieldAlert size={24} />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          Access Restricted
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
          You are currently signed in as a{' '}
          <span className="font-semibold capitalize text-charcoal">
            {currentUser.role}
          </span>
          . This area requires{' '}
          <span className="font-semibold capitalize text-charcoal">
            {allowedRoles.join(' or ')}
          </span>{' '}
          access.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to={getDashboardPath(currentUser.role)}>
            <Button variant="primary" size="medium">
              Go to My Dashboard
            </Button>
          </Link>
          <Link to="/">
            <Button variant="secondary" size="medium">
              Back to Homepage
            </Button>
          </Link>
        </div>
      </section>
    )
  }

  return children
}

export default ProtectedRoute
