import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '../types/user'
import type { AuthResponse } from '../types/user'
import { apiFetch, ApiError } from '../lib/api'

const AUTHENTICATED_TOKEN = 'authenticated'

type AuthContextValue = {
  token: string | null
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<User>
  register: (email: string, password: string, name: string) => Promise<User>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    if (!token) {
      setUser(null)
      return
    }
    try {
      const me = await apiFetch<User>('/api/auth/me')
      setToken(AUTHENTICATED_TOKEN)
      setUser(me)
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
        setToken(null)
        setUser(null)
        return
      }
      throw e
    }
  }, [token])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    apiFetch<User>('/api/auth/me')
      .then((me) => {
        if (!cancelled) {
          setToken(AUTHENTICATED_TOKEN)
          setUser(me)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setToken(null)
          setUser(null)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiFetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    setToken(AUTHENTICATED_TOKEN)
    setUser(data.user)
    return data.user
  }, [])

  const register = useCallback(
    async (email: string, password: string, name: string) => {
      const data = await apiFetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name }),
      })
      setToken(AUTHENTICATED_TOKEN)
      setUser(data.user)
      return data.user
    },
    []
  )

  const logout = useCallback(() => {
    void apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      loading,
      login,
      register,
      logout,
      refreshUser,
    }),
    [token, user, loading, login, register, logout, refreshUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
