import { ArrowLeft, Clock3, Heart, Star } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { DetailSkeleton } from '../components/DetailSkeleton'
import { ErrorState } from '../components/ErrorState'
import { Layout } from '../components/Layout'
import { MovieComments } from '../components/MovieComments'
import { PosterImage } from '../components/PosterImage'
import { useFavorites } from '../hooks/useFavorites'
import { useMovieDetails } from '../hooks/useMovies'

export function MovieDetailPage() {
  const { imdbId } = useParams()
  const navigate = useNavigate()
  const { data: movie, isLoading, error, refetch } = useMovieDetails(imdbId)
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = imdbId ? isFavorite(imdbId) : false
  const genres = movie?.Genre && movie.Genre !== 'N/A' ? movie.Genre.split(', ') : []

  return (
    <Layout showSearch={false}>
      <section className="detail-section">
        <button className="back-button" type="button" onClick={() => navigate(-1)}>
          <ArrowLeft size={19} aria-hidden="true" />
          Back
        </button>

        {isLoading && <DetailSkeleton />}

        {!isLoading && error && (
          <ErrorState
            message={error instanceof Error ? error.message : 'The selected movie could not be loaded.'}
            onRetry={() => refetch()}
          />
        )}

        {!isLoading && movie && (
          <>
            <article className="movie-detail">
              <div className="detail-poster">
                <PosterImage title={movie.Title} poster={movie.Poster} />
              </div>
              <div className="detail-copy">
                <p className="eyebrow">{movie.Year}</p>
                <h1>{movie.Title}</h1>
                <div className="meta-row">
                  <span>
                    <Star size={18} aria-hidden="true" /> {movie.imdbRating}/10
                  </span>
                  <span>
                    <Clock3 size={18} aria-hidden="true" /> {movie.Runtime}
                  </span>
                  <span>{movie.Rated}</span>
                </div>
                <p className="plot">{movie.Plot}</p>

                <div className="genre-row" aria-label="Genres">
                  {genres.map((genre) => (
                    <span key={genre}>{genre}</span>
                  ))}
                </div>

                <dl className="detail-list">
                  <div>
                    <dt>Director</dt>
                    <dd>{movie.Director}</dd>
                  </div>
                  <div>
                    <dt>Actors</dt>
                    <dd>{movie.Actors}</dd>
                  </div>
                  <div>
                    <dt>Writers</dt>
                    <dd>{movie.Writer}</dd>
                  </div>
                </dl>

                <button
                  className={`detail-favorite ${favorited ? 'is-active' : ''}`}
                  type="button"
                  onClick={() => imdbId && toggleFavorite(imdbId, movie.Title)}
                >
                  <Heart size={20} aria-hidden="true" fill={favorited ? 'currentColor' : 'none'} />
                  {favorited ? 'Remove from favorites' : 'Add to favorites'}
                </button>
              </div>
            </article>

            <MovieComments movieId={imdbId} />
          </>
        )}
      </section>
    </Layout>
  )
}
