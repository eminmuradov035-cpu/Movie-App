import { createContext } from 'react'

export type UserProfile = {
  name: string
  email: string
}

export type AuthContextValue = {
  user: UserProfile | null
  isAuthenticated: boolean
  login: (profile: UserProfile) => void
  logout: () => void
  updateProfile: (profile: UserProfile) => void
}

export const PROFILE_STORAGE_KEY = 'just-film-profile'

export const AuthContext = createContext<AuthContextValue | null>(null)
