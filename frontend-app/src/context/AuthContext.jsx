import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { loginUser, registerUser, getProfile } from '../services/authService.js'

const AuthContext = createContext(null)

const TOKEN_STORAGE_KEY = 'goodreads_demo_token'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY))
  const [isLoading, setIsLoading] = useState(true)

  // On first load, if a demo token exists, try to resolve it back to a
  // user profile — this is what the future JWT-based "stay logged in"
  // flow will do for real.
  useEffect(() => {
    let cancelled = false
    async function restoreSession() {
      if (!token) {
        setIsLoading(false)
        return
      }
      try {
        const profile = await getProfile(token)
        if (!cancelled) setUser(profile)
      } catch {
        if (!cancelled) {
          setToken(null)
          localStorage.removeItem(TOKEN_STORAGE_KEY)
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    restoreSession()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const login = useCallback(async (credentials) => {
    const { user: loggedInUser, token: newToken } = await loginUser(credentials)
    setUser(loggedInUser)
    setToken(newToken)
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken)
    return loggedInUser
  }, [])

  const register = useCallback(async (userData) => {
    return registerUser(userData)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }, [])

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
