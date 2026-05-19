import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { Layout } from '../components/Layout'
import { MovieGrid } from '../components/MovieGrid'
import { MovieGridSkeleton } from '../components/MovieGridSkeleton'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import { DEFAULT_CATEGORY_ID, movieCategories, useMovieSearchPages } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'
import type { ApiMovieSummary } from '../types/movie'

function dedupeMovies(movies: ApiMovieSummary[]) {
  return Array.from(new Map(movies.map((movie) => [movie.imdbID, movie])).values())
}

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { t } = usePreferences()
  const [searchValue, setSearchValue] = useState(searchParams.get('q') ?? '')
  const [searchPageCount, setSearchPageCount] = useState(1)
  const [categoryPageCount, setCategoryPageCount] = useState(1)
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    searchParams.get('category') ?? DEFAULT_CATEGORY_ID,
  )
  const debouncedSearch = useDebouncedValue(searchValue.trim())
  const hasSearch = debouncedSearch.length >= 3
  const selectedCategory =
    movieCategories.find((category) => category.id === selectedCategoryId) ??
    movieCategories.find((category) => category.id === DEFAULT_CATEGORY_ID)!
  const searchQueries = useMovieSearchPages(debouncedSearch, searchPageCount, 3)
  const categoryQueries = useMovieSearchPages(selectedCategory.query, categoryPageCount, 1)
  const searchResults = dedupeMovies(searchQueries.flatMap((query) => query.data?.Search ?? []))
  const categoryResults = dedupeMovies(categoryQueries.flatMap((query) => query.data?.Search ?? []))
  const totalSearchResults = Number(searchQueries[0]?.data?.totalResults ?? 0)
  const totalCategoryResults = Number(categoryQueries[0]?.data?.totalResults ?? 0)
  const searchHasMore = hasSearch && searchResults.length < totalSearchResults
  const categoryHasMore = !hasSearch && categoryResults.length < totalCategoryResults
  const movies = hasSearch ? searchResults : categoryResults
  const isLoading = hasSearch
    ? searchQueries.some((query) => query.isLoading) && searchResults.length === 0
    : categoryQueries.some((query) => query.isLoading) && categoryResults.length === 0
  const isFetchingMore = hasSearch
    ? searchQueries.some((query) => query.isFetching) && searchResults.length > 0
    : categoryQueries.some((query) => query.isFetching) && categoryResults.length > 0
  const error = hasSearch ? searchQueries.find((query) => query.isError)?.error : categoryQueries.find((query) => query.isError)?.error
  const hasMore = hasSearch ? searchHasMore : categoryHasMore

  const loadMore = useCallback(() => {
    if (hasSearch) {
      setSearchPageCount((page) => page + 1)
      return
    }

    setCategoryPageCount((page) => page + 1)
  }, [hasSearch])

  const sentinelRef = useInfiniteScroll({
    enabled: movies.length > 0 && !error,
    hasMore,
    isLoading: isFetchingMore,
    onLoadMore: loadMore,
  })

  useEffect(() => {
    const nextParams: Record<string, string> = {}

    if (searchValue.trim()) {
      nextParams.q = searchValue.trim()
    }

    if (selectedCategoryId !== DEFAULT_CATEGORY_ID) {
      nextParams.category = selectedCategoryId
    }

    setSearchParams(nextParams, { replace: true })
  }, [searchValue, selectedCategoryId, setSearchParams])

  const heading = hasSearch ? `${t('resultsFor')} "${debouncedSearch}"` : t(selectedCategory.labelKey)
  const helperText = useMemo(() => {
    if (hasSearch) {
      return totalSearchResults ? `${totalSearchResults} ${t('resultsFound')}` : t('liveSearch')
    }

    return totalCategoryResults ? `${categoryResults.length} / ${totalCategoryResults}. ${t('categoryFeed')}` : t('categoryFeed')
  }, [categoryResults.length, hasSearch, t, totalCategoryResults, totalSearchResults])

  const handleSearchChange = (value: string) => {
    setSearchPageCount(1)
    setSearchValue(value)
  }

  return (
    <Layout searchValue={searchValue} onSearchChange={handleSearchChange}>
      <section className="content-section" aria-labelledby="movies-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('browse')}</p>
            <h1 id="movies-heading">{heading}</h1>
          </div>
          <p>{helperText}</p>
        </div>

        {!hasSearch && (
          <div className="category-bar" aria-label={t('categories')}>
            {movieCategories.map((category) => (
              <button
                className={`category-chip ${selectedCategory.id === category.id ? 'is-active' : ''}`}
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategoryId(category.id)
                  setCategoryPageCount(1)
                }}
              >
                {t(category.labelKey)}
              </button>
            ))}
          </div>
        )}

        {debouncedSearch.length > 0 && debouncedSearch.length < 3 && (
          <EmptyState title={t('keepTyping')} message={t('searchStarts')} />
        )}

        {isLoading && <MovieGridSkeleton />}

        {!isLoading && error && (
          <ErrorState
            message={error instanceof Error ? error.message : 'Something went wrong while loading movies.'}
            onRetry={() =>
              hasSearch
                ? searchQueries.forEach((query) => query.refetch())
                : categoryQueries.forEach((query) => query.refetch())
            }
          />
        )}

        {!isLoading && !error && debouncedSearch.length >= 3 && movies.length === 0 && (
          <EmptyState title={t('noResults')} message={t('noResultsMessage')} />
        )}

        {!isLoading && !error && movies.length > 0 && (
          <>
            <MovieGrid movies={movies} />
            <div ref={sentinelRef} className="infinite-scroll-sentinel" aria-hidden="true" />
            {isFetchingMore && <p className="infinite-scroll-status">{t('loadingMore')}</p>}
            {!hasMore && <p className="end-of-results">{t('noMoreResults')}</p>}
          </>
        )}
      </section>
    </Layout>
  )
}
