import type { ApiMovieSummary } from '../types/movie'
import { MovieCard } from './MovieCard'

export function MovieGrid({ movies }: { movies: ApiMovieSummary[] }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  )
}
