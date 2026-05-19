import { useQueries, useQuery } from '@tanstack/react-query'
import { fetchMovieByTitle, fetchMovieDetails, fetchMovies } from '../api/omdb'
import type { TranslationKey } from '../context/preferences'

export type MovieCategory = {
  id: string
  labelKey: TranslationKey
  query: string
}

export const DEFAULT_CATEGORY_ID = 'all'

export const movieCategories: MovieCategory[] = [
  { id: DEFAULT_CATEGORY_ID, labelKey: 'all', query: 'movie' },
  { id: 'animation', labelKey: 'animation', query: 'animation' },
  { id: 'action', labelKey: 'action', query: 'action' },
  { id: 'drama', labelKey: 'drama', query: 'drama' },
  { id: 'comedy', labelKey: 'comedy', query: 'comedy' },
  { id: 'horror', labelKey: 'horror', query: 'horror' },
  { id: 'sci-fi', labelKey: 'sciFi', query: 'sci-fi' },
]

export const defaultMovieTitles = [
  'Spirited Away',
  'My Neighbor Totoro',
  'Wolf Children',
  '5 Centimeters per Second',
  'Suzume',
  "Howl's Moving Castle",
  'Summer Wars',
  'Your Name',
  'Princess Mononoke',
  'A Silent Voice',
  'Weathering with You',
  'The Boy and the Beast',
  'Paprika',
  'The Wind Rises',
  'The Girl Who Leapt Through Time',
  'Ponyo',
]

export function useMovieSearch(searchTerm: string, page: number) {
  return useQuery({
    queryKey: ['movies', 'search', searchTerm, page],
    queryFn: () => fetchMovies(searchTerm, page),
    enabled: searchTerm.length >= 3,
  })
}

export function useMovieSearchPages(searchTerm: string, pageCount: number, minLength = 3) {
  return useQueries({
    queries: Array.from({ length: pageCount }, (_, index) => {
      const page = index + 1

      return {
        queryKey: ['movies', 'search', searchTerm, page],
        queryFn: () => fetchMovies(searchTerm, page),
        enabled: searchTerm.trim().length >= minLength,
      }
    }),
  })
}

export function useMovieDetails(imdbId?: string) {
  return useQuery({
    queryKey: ['movie', imdbId],
    queryFn: () => fetchMovieDetails(imdbId ?? ''),
    enabled: Boolean(imdbId),
  })
}

export function useDefaultMovies(limit: number) {
  return useQueries({
    queries: defaultMovieTitles.slice(0, limit).map((title) => ({
      queryKey: ['movie', 'title', title],
      queryFn: () => fetchMovieByTitle(title),
      staleTime: 5 * 60 * 1000,
    })),
  })
}

export function useFavoriteMovies(favorites: string[]) {
  return useQueries({
    queries: favorites.map((imdbId) => ({
      queryKey: ['movie', imdbId],
      queryFn: () => fetchMovieDetails(imdbId),
      enabled: Boolean(imdbId),
    })),
  })
}
