import { EmptyState } from '../components/EmptyState'
import { Layout } from '../components/Layout'
import { MovieCard } from '../components/MovieCard'
import { MovieGridSkeleton } from '../components/MovieGridSkeleton'
import { useFavorites } from '../hooks/useFavorites'
import { useFavoriteMovies } from '../hooks/useMovies'

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites()
  const favoriteQueries = useFavoriteMovies(favorites)
  const isLoading = favoriteQueries.some((query) => query.isLoading)
  const movies = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []))

  return (
    <Layout showSearch={false}>
      <section className="content-section" aria-labelledby="favorites-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Saved</p>
            <h1 id="favorites-heading">Favorite movies</h1>
          </div>
          <p>{favorites.length} saved</p>
        </div>

        {isLoading && <MovieGridSkeleton />}
        {!isLoading && favorites.length === 0 && (
          <EmptyState title="No favorites yet" message="Tap the heart on any movie to build your list." />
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
                    const confirmed = window.confirm(`Remove ${movie.Title} from favorites?`)
                    if (confirmed) {
                      toggleFavorite(movie.imdbID, movie.Title)
                    }
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  )
}
