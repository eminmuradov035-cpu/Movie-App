import { useQuery } from '@tanstack/react-query'
import { fetchLocalizedMovieDetails, fetchMovieTrailer } from '../api/tmdb'
import type { LanguageCode } from '../context/preferences'

export function useLocalizedMovieDetails(imdbId: string | undefined, language: LanguageCode) {
  return useQuery({
    queryKey: ['movie', 'tmdb', imdbId, language],
    queryFn: () => fetchLocalizedMovieDetails(imdbId ?? '', language),
    enabled: Boolean(imdbId),
    staleTime: 10 * 60 * 1000,
  })
}

export function useMovieTrailer(imdbId: string | undefined, language: LanguageCode, title?: string) {
  return useQuery({
    queryKey: ['movie', 'trailer', imdbId, language, title],
    queryFn: () => fetchMovieTrailer(imdbId ?? '', language, title),
    enabled: Boolean(imdbId),
    staleTime: 10 * 60 * 1000,
  })
}
