import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, PROFILE_STORAGE_KEY, type UserProfile } from './auth'

function readStoredProfile(): UserProfile | null {
  const stored = localStorage.getItem(PROFILE_STORAGE_KEY)

  if (!stored) {
    return null
  }

  try {
    return JSON.parse(stored) as UserProfile
  } catch {
    return null
  }
}

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserProfile | null>(readStoredProfile)

  const login = useCallback((profile: UserProfile) => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
    setUser(profile)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(PROFILE_STORAGE_KEY)
    setUser(null)
  }, [])

  const updateProfile = useCallback((profile: UserProfile) => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
    setUser(profile)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      updateProfile,
    }),
    [login, logout, updateProfile, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
