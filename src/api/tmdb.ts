import type { LanguageCode } from '../context/preferences'
import { buildVimeoEmbedUrl, buildYoutubeEmbedUrl, buildYoutubeSearchUrl } from '../utils/trailerEmbed'

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY
const TMDB_BASE = 'https://api.themoviedb.org/3'

const languageMap: Record<LanguageCode, string> = {
  en: 'en-US',
  az: 'az-AZ',
  ru: 'ru-RU',
  de: 'de-DE',
}

export type TmdbLocalizedDetails = {
  title: string
  overview: string
  tagline?: string
  runtime?: number
  genres: string[]
}

export type MovieTrailer = {
  embedUrl?: string
  watchUrl?: string
  name: string
}

function tmdbUrl(path: string, params: Record<string, string> = {}) {
  const search = new URLSearchParams({ api_key: TMDB_API_KEY ?? '', ...params })
  return `${TMDB_BASE}${path}?${search.toString()}`
}

async function tmdbFetch<T>(url: string): Promise<T | null> {
  if (!TMDB_API_KEY) {
    return null
  }

  const response = await fetch(url)

  if (!response.ok) {
    return null
  }

  return (await response.json()) as T
}

async function findTmdbId(imdbId: string): Promise<number | null> {
  const data = await tmdbFetch<{
    movie_results?: Array<{ id: number }>
  }>(tmdbUrl(`/find/${imdbId}`, { external_source: 'imdb_id' }))

  return data?.movie_results?.[0]?.id ?? null
}

type TmdbVideo = {
  key: string
  name: string
  site: string
  type: string
}

function pickTrailerEmbed(videos: TmdbVideo[]): MovieTrailer | null {
  const trailer =
    videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ??
    videos.find((video) => video.site === 'YouTube') ??
    videos.find((video) => video.site === 'Vimeo' && video.type === 'Trailer') ??
    videos.find((video) => video.site === 'Vimeo')

  if (!trailer) {
    return null
  }

  if (trailer.site === 'YouTube') {
    return {
      embedUrl: buildYoutubeEmbedUrl(trailer.key),
      name: trailer.name,
    }
  }

  if (trailer.site === 'Vimeo') {
    return {
      embedUrl: buildVimeoEmbedUrl(trailer.key),
      name: trailer.name,
    }
  }

  return null
}

async function fetchVideosForMovie(tmdbId: number, language: LanguageCode) {
  const locale = languageMap[language]
  const data = await tmdbFetch<{ results?: TmdbVideo[] }>(
    tmdbUrl(`/movie/${tmdbId}/videos`, { language: locale }),
  )

  const localized = data?.results ?? []

  if (localized.length > 0) {
    return localized
  }

  if (locale === 'en-US') {
    return localized
  }

  const fallback = await tmdbFetch<{ results?: TmdbVideo[] }>(
    tmdbUrl(`/movie/${tmdbId}/videos`, { language: 'en-US' }),
  )

  return fallback?.results ?? []
}

export async function fetchLocalizedMovieDetails(imdbId: string, language: LanguageCode) {
  const tmdbId = await findTmdbId(imdbId)

  if (!tmdbId) {
    return null
  }

  const locale = languageMap[language]
  const movie = await tmdbFetch<{
    title?: string
    overview?: string
    tagline?: string
    runtime?: number
    genres?: Array<{ name: string }>
  }>(tmdbUrl(`/movie/${tmdbId}`, { language: locale }))

  if (!movie?.title) {
    return null
  }

  return {
    title: movie.title,
    overview: movie.overview || '',
    tagline: movie.tagline,
    runtime: movie.runtime,
    genres: movie.genres?.map((genre) => genre.name) ?? [],
  } satisfies TmdbLocalizedDetails
}

export async function fetchMovieTrailer(
  imdbId: string,
  language: LanguageCode,
  title?: string,
): Promise<MovieTrailer | null> {
  const tmdbId = await findTmdbId(imdbId)

  if (tmdbId && TMDB_API_KEY) {
    const videos = await fetchVideosForMovie(tmdbId, language)
    const embedded = pickTrailerEmbed(videos)

    if (embedded) {
      return embedded
    }
  }

  if (!title) {
    return null
  }

  return {
    watchUrl: buildYoutubeSearchUrl(`${title} official trailer`),
    name: `${title} trailer`,
  }
}
