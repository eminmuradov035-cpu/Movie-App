import { EmptyState } from '../components/EmptyState'
import { Layout } from '../components/Layout'
import { MovieCard } from '../components/MovieCard'
import { MovieGridSkeleton } from '../components/MovieGridSkeleton'
import { useFavorites } from '../hooks/useFavorites'
import { useFavoriteMovies } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites()
  const { t } = usePreferences()
  const favoriteQueries = useFavoriteMovies(favorites)
  const isLoading = favoriteQueries.some((query) => query.isLoading)
  const movies = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []))

  return (
    <Layout showSearch={false}>
      <section className="content-section" aria-labelledby="favorites-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('saved')}</p>
            <h1 id="favorites-heading">{t('favoriteMovies')}</h1>
          </div>
          <p>
            {favorites.length} {t('savedCount')}
          </p>
        </div>

        {isLoading && <MovieGridSkeleton />}
        {!isLoading && favorites.length === 0 && (
          <EmptyState title={t('noFavorites')} message={t('noFavoritesMessage')} />
        )}
        {!isLoading && movies.length > 0 && (
          <div className="movie-grid">
            {movies.map((movie) => (
              <div className="favorite-card-wrap" key={movie.imdbID}>
                <MovieCard movie={movie} />
                <button
                  className="remove-favorite"
                  type="button"
                  onClick={() => {
                    const confirmed = window.confirm(`${t('removeConfirm')} ${movie.Title}`)
                    if (confirmed) {
                      toggleFavorite(movie.imdbID, movie.Title)
                    }
                  }}
                >
                  {t('remove')}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  )
}
