import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function Login() {
  useDocumentTitle('Log in')
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectMessage = location.state?.message
  const redirectTo = location.state?.from?.pathname || '/'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await login({ username, password })
      showToast('Welcome back!')
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto py-8">
      <h1 className="font-display text-3xl text-ink mb-1">Log in</h1>
      <p className="text-sage text-sm mb-6">
        This simulates <code className="text-xs bg-parchment-dark px-1 py-0.5 rounded">POST /login</code> on the future backend.
      </p>

      {redirectMessage && (
        <p className="text-sm bg-brass/15 text-brass-dark rounded-md px-3 py-2 mb-4">{redirectMessage}</p>
      )}

      <form onSubmit={handleSubmit} className="bg-surface rounded-2xl shadow-sm p-6 space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-ink mb-1">Username</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          />
        </div>

        {error && <p className="text-sm text-burgundy-dark">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-md bg-ink text-parchment font-semibold hover:bg-ink-light transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>

        <p className="text-xs text-sage text-center">
          Demo credentials: <span className="font-mono">demo_user</span> / <span className="font-mono">demo123</span>
        </p>
      </form>

      <p className="text-sm text-sage text-center mt-4">
        Don't have an account?{' '}
        <Link to="/register" className="text-brass-dark font-medium hover:underline">Register</Link>
      </p>
    </div>
  )
}
