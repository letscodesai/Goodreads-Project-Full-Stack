import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Loader from './Loader.jsx'

// This is the frontend's stand-in for the future Express
// `authenticateToken` middleware: it checks whether a valid session
// exists before letting a page render, the same way the backend will
// check a JWT before letting a controller run.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <Loader label="Checking your session…" />

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location, message: 'Please login to continue.' }}
      />
    )
  }

  return children
}
