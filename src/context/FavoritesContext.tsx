import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'react-toastify'
import { FavoritesContext, type FavoritesContextValue } from './favorites'

const FAVORITES_KEY = 'movieFavorites'

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY)
      return stored ? (JSON.parse(stored) as string[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: (imdbId) => favorites.includes(imdbId),
      toggleFavorite: (imdbId, title) => {
        setFavorites((current) => {
          const exists = current.includes(imdbId)
          toast.success(
            exists
              ? `${title ?? 'Movie'} removed from favorites`
              : `${title ?? 'Movie'} added to favorites`,
          )
          return exists ? current.filter((id) => id !== imdbId) : [...current, imdbId]
        })
      },
      clearFavorites: () => setFavorites([]),
    }),
    [favorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
