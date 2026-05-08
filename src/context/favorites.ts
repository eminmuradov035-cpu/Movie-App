import { createContext } from 'react'

export type FavoritesContextValue = {
  favorites: string[]
  isFavorite: (imdbId: string) => boolean
  toggleFavorite: (imdbId: string, title?: string) => void
  clearFavorites: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
