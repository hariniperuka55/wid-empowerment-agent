import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, requireProfile = true }) {
  const { phoneVerified, isAuthenticated } = useAuth()
  const location = useLocation()

  if (!phoneVerified && !isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }
  if (requireProfile && !isAuthenticated) {
    return <Navigate to="/onboarding" replace state={{ from: location.pathname + location.search }} />
  }
  return children
}
