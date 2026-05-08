import type { ApiMovieDetails, SearchResponse } from '../types/movie'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '4cf36beb'
const API_URL = 'https://www.omdbapi.com/'

function apiUrl(params: Record<string, string>) {
  const searchParams = new URLSearchParams({ apikey: API_KEY, ...params })
  return `${API_URL}?${searchParams.toString()}`
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Network error. Please check your connection and try again.')
  }

  const data = (await response.json()) as T & { Response?: string; Error?: string }

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie data could not be loaded.')
  }

  return data as T
}

export function fetchMovies(searchTerm: string, page = 1) {
  return fetchJson<SearchResponse>(apiUrl({ s: searchTerm, page: String(page) }))
}

export function fetchMovieDetails(imdbId: string) {
  return fetchJson<ApiMovieDetails>(apiUrl({ i: imdbId, plot: 'full' }))
}

export function fetchMovieByTitle(title: string) {
  return fetchJson<ApiMovieDetails>(apiUrl({ t: title, plot: 'short' }))
}
