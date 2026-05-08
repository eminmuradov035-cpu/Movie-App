import { Heart } from 'lucide-react'
import { memo } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { useMovieDetails } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'
import type { ApiMovieSummary } from '../types/movie'
import { PosterImage } from './PosterImage'

type MovieCardProps = {
  movie: ApiMovieSummary
}

export const MovieCard = memo(function MovieCard({ movie }: MovieCardProps) {
  const { data } = useMovieDetails(movie.imdbID)
  const { isFavorite, toggleFavorite } = useFavorites()
  const { t } = usePreferences()
  const favorited = isFavorite(movie.imdbID)

  return (
    <article className="movie-card">
      <PosterImage title={movie.Title} poster={movie.Poster} />
      <div className="movie-footer">
        <h2>{movie.Title}</h2>
        <p className="director">
          {t('director')}: {data?.Director && data.Director !== 'N/A' ? data.Director : t('loading')}
        </p>
        <div className="action-row">
          <Link className="open-button" to={`/movie/${movie.imdbID}`}>
            {t('open')}
          </Link>
          <button
            className={`favorite-button ${favorited ? 'is-active' : ''}`}
            type="button"
            aria-label={favorited ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`}
            onClick={() => toggleFavorite(movie.imdbID, movie.Title)}
          >
            <Heart aria-hidden="true" fill={favorited ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </article>
  )
})
