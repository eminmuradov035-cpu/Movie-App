import { ArrowLeft, Clock3, Heart, Play, Star } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DetailSkeleton } from '../components/DetailSkeleton'
import { ErrorState } from '../components/ErrorState'
import { Layout } from '../components/Layout'
import { MovieComments } from '../components/MovieComments'
import { PosterImage } from '../components/PosterImage'
import { TrailerPlayer } from '../components/TrailerPlayer'
import { useFavorites } from '../hooks/useFavorites'
import { useLocalizedMovieDetails, useMovieTrailer } from '../hooks/useMovieExtras'
import { useMovieDetails } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'

export function MovieDetailPage() {
  const { imdbId } = useParams()
  const navigate = useNavigate()
  const { data: movie, isLoading, error, refetch } = useMovieDetails(imdbId)
  const { language, t } = usePreferences()
  const { data: localized } = useLocalizedMovieDetails(imdbId, language)
  const { data: trailer } = useMovieTrailer(imdbId, language, movie?.Title)
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = imdbId ? isFavorite(imdbId) : false

  const displayTitle = localized?.title || movie?.Title || ''
  const displayPlot = localized?.overview || movie?.Plot || ''
  const displayRuntime = localized?.runtime ? `${localized.runtime} min` : movie?.Runtime
  const genres = useMemo(() => {
    if (localized?.genres?.length) {
      return localized.genres
    }

    if (movie?.Genre && movie.Genre !== 'N/A') {
      return movie.Genre.split(', ')
    }

    return []
  }, [localized?.genres, movie?.Genre])

  return (
    <Layout showSearch={false}>
      <section className="detail-section">
        <button className="back-button" type="button" onClick={() => navigate(-1)}>
          <ArrowLeft size={19} aria-hidden="true" />
          {t('back')}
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
                <PosterImage title={displayTitle} poster={movie.Poster} />
              </div>
              <div className="detail-copy">
                <p className="eyebrow">{movie.Year}</p>
                <h1>{displayTitle}</h1>
                {localized?.tagline && <p className="detail-tagline">{localized.tagline}</p>}
                <div className="meta-row">
                  <span>
                    <Star size={18} aria-hidden="true" /> {movie.imdbRating}/10
                  </span>
                  {displayRuntime && displayRuntime !== 'N/A' && (
                    <span>
                      <Clock3 size={18} aria-hidden="true" /> {displayRuntime}
                    </span>
                  )}
                  <span>{movie.Rated}</span>
                </div>
                <p className="plot">{displayPlot}</p>

                <div className="genre-row" aria-label="Genres">
                  {genres.map((genre) => (
                    <span key={genre}>{genre}</span>
                  ))}
                </div>

                <dl className="detail-list">
                  <div>
                    <dt>{t('director')}</dt>
                    <dd>{movie.Director}</dd>
                  </div>
                  <div>
                    <dt>{t('actors')}</dt>
                    <dd>{movie.Actors}</dd>
                  </div>
                  <div>
                    <dt>{t('writers')}</dt>
                    <dd>{movie.Writer}</dd>
                  </div>
                </dl>

                <button
                  className={`detail-favorite ${favorited ? 'is-active' : ''}`}
                  type="button"
                  onClick={() => imdbId && toggleFavorite(imdbId, movie.Title)}
                >
                  <Heart size={20} aria-hidden="true" fill={favorited ? 'currentColor' : 'none'} />
                  {favorited ? t('removeFavorites') : t('addFavorites')}
                </button>
              </div>
            </article>

            <section className="trailer-section" aria-labelledby="trailer-heading">
              <div className="trailer-heading">
                <Play size={22} aria-hidden="true" />
                <h2 id="trailer-heading">{t('trailer')}</h2>
              </div>
              {trailer?.embedUrl ? (
                <TrailerPlayer embedUrl={trailer.embedUrl} title={trailer.name || `${displayTitle} trailer`} />
              ) : trailer?.watchUrl ? (
                <a className="open-button trailer-link" href={trailer.watchUrl} target="_blank" rel="noreferrer">
                  <Play size={18} aria-hidden="true" />
                  {t('watchTrailer')}
                </a>
              ) : (
                <p className="trailer-empty">{t('noTrailer')}</p>
              )}
            </section>

            <MovieComments movieId={imdbId} />
          </>
        )}
      </section>
    </Layout>
  )
}
