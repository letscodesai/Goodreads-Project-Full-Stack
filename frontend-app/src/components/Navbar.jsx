import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

const linkClass = ({ isActive }) =>
  `px-3 py-2 text-sm font-medium rounded-md transition-colors ${
    isActive ? 'text-brass-light bg-white/5' : 'text-parchment/80 hover:text-parchment hover:bg-white/5'
  }`

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    logout()
    showToast('You have been logged out.')
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="bg-ink sticky top-0 z-40 shadow-md">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="font-display text-2xl text-parchment tracking-tight flex items-center gap-2">
          <span aria-hidden="true">📖</span> Goodreads
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/books" className={linkClass}>Books</NavLink>
          <NavLink to="/authors" className={linkClass}>Authors</NavLink>
          {isAuthenticated && (
            <NavLink to="/books/new" className={linkClass}>Add Book</NavLink>
          )}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={linkClass}>
                {user?.name?.split(' ')[0] || 'Profile'}
              </NavLink>
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm font-medium rounded-md text-parchment/80 hover:text-parchment hover:bg-white/5 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink
                to="/register"
                className="px-3 py-2 text-sm font-semibold rounded-md bg-brass text-ink hover:bg-brass-light transition-colors"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        <button
          className="md:hidden text-parchment p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-1">
          <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/books" className={linkClass} onClick={() => setMenuOpen(false)}>Books</NavLink>
          <NavLink to="/authors" className={linkClass} onClick={() => setMenuOpen(false)}>Authors</NavLink>
          {isAuthenticated && (
            <NavLink to="/books/new" className={linkClass} onClick={() => setMenuOpen(false)}>Add Book</NavLink>
          )}
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={linkClass} onClick={() => setMenuOpen(false)}>Profile</NavLink>
              <button onClick={handleLogout} className="text-left px-3 py-2 text-sm font-medium rounded-md text-parchment/80 hover:bg-white/5">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={() => setMenuOpen(false)}>Login</NavLink>
              <NavLink to="/register" className={linkClass} onClick={() => setMenuOpen(false)}>Register</NavLink>
            </>
          )}
        </div>
      )}
    </header>
  )
}
