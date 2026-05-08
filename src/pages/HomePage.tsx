import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { Layout } from '../components/Layout'
import { MovieGrid } from '../components/MovieGrid'
import { MovieGridSkeleton } from '../components/MovieGridSkeleton'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { defaultMovieTitles, useDefaultMovies, useMovieSearchPages } from '../hooks/useMovies'

const INITIAL_VISIBLE_DEFAULTS = 8
const DEFAULT_VIEW_MORE_STEP = 4

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchValue, setSearchValue] = useState(searchParams.get('q') ?? '')
  const [searchPageCount, setSearchPageCount] = useState(1)
  const [defaultLimit, setDefaultLimit] = useState(INITIAL_VISIBLE_DEFAULTS)
  const debouncedSearch = useDebouncedValue(searchValue.trim())
  const hasSearch = debouncedSearch.length >= 3
  const searchQueries = useMovieSearchPages(debouncedSearch, searchPageCount)
  const defaultQueries = useDefaultMovies(defaultLimit)
  const defaultMovies = defaultQueries.flatMap((query) => (query.data ? [query.data] : []))
  const defaultLoading = defaultQueries.some((query) => query.isLoading)
  const defaultError = defaultQueries.find((query) => query.isError)?.error
  const searchResults = searchQueries.flatMap((query) => query.data?.Search ?? [])
  const totalSearchResults = Number(searchQueries[0]?.data?.totalResults ?? 0)
  const searchHasMore = hasSearch && searchResults.length < totalSearchResults
  const defaultHasMore = !hasSearch && defaultLimit < defaultMovieTitles.length
  const movies = hasSearch ? searchResults : defaultMovies
  const isLoading = hasSearch ? searchQueries.some((query) => query.isLoading) && searchResults.length === 0 : defaultLoading
  const isViewMoreLoading = hasSearch
    ? searchQueries.some((query) => query.isFetching) && searchResults.length > 0
    : defaultLoading
  const error = hasSearch ? searchQueries.find((query) => query.isError)?.error : defaultError

  useEffect(() => {
    if (searchValue.trim()) {
      setSearchParams({ q: searchValue.trim() }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }, [searchValue, setSearchParams])

  const heading = hasSearch ? `Results for "${debouncedSearch}"` : 'Popular anime movies'
  const helperText = useMemo(() => {
    if (hasSearch) {
      return totalSearchResults ? `${totalSearchResults} OMDB results found.` : 'Live OMDB search with cached detail lookups.'
    }

    return `${defaultMovies.length} of ${defaultMovieTitles.length} curated movies loaded.`
  }, [defaultMovies.length, hasSearch, totalSearchResults])

  const handleViewMore = () => {
    if (hasSearch) {
      setSearchPageCount((page) => page + 1)
      return
    }

    setDefaultLimit((limit) => Math.min(limit + DEFAULT_VIEW_MORE_STEP, defaultMovieTitles.length))
  }

  const handleSearchChange = (value: string) => {
    setSearchPageCount(1)
    setSearchValue(value)
  }

  return (
    <Layout searchValue={searchValue} onSearchChange={handleSearchChange}>
      <section className="content-section" aria-labelledby="movies-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Browse</p>
            <h1 id="movies-heading">{heading}</h1>
          </div>
          <p>{helperText}</p>
        </div>

        {debouncedSearch.length > 0 && debouncedSearch.length < 3 && (
          <EmptyState title="Keep typing" message="Search starts when you enter at least 3 characters." />
        )}

        {isLoading && <MovieGridSkeleton />}

        {!isLoading && error && (
          <ErrorState
            message={error instanceof Error ? error.message : 'Something went wrong while loading movies.'}
            onRetry={() =>
              hasSearch
                ? searchQueries.forEach((query) => query.refetch())
                : defaultQueries.forEach((query) => query.refetch())
            }
          />
        )}

        {!isLoading && !error && debouncedSearch.length >= 3 && movies.length === 0 && (
          <EmptyState title="No results found" message="Try a different title, year, or shorter phrase." />
        )}

        {!isLoading && !error && movies.length > 0 && (
          <>
            <MovieGrid movies={movies} />
            {(searchHasMore || defaultHasMore) && (
              <div className="view-more-wrap">
                <button className="view-more-button" type="button" onClick={handleViewMore} disabled={isViewMoreLoading}>
                  {isViewMoreLoading ? 'Loading...' : 'View more'}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </Layout>
  )
}
