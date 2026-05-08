import { User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Layout } from '../components/Layout'
import { useFavorites } from '../hooks/useFavorites'
import { useFavoriteMovies } from '../hooks/useMovies'

export function ProfilePage() {
  const { favorites } = useFavorites()
  const favoriteQueries = useFavoriteMovies(favorites.slice(0, 3))
  const recentMovies = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []))

  return (
    <Layout showSearch={false}>
      <section className="profile-section">
        <div className="profile-hero">
          <div className="avatar" aria-hidden="true">
            <User size={44} />
          </div>
          <div>
            <p className="eyebrow">Profile</p>
            <h1>Film Explorer</h1>
            <p>Personal watch space for saved OMDB favorites.</p>
          </div>
          <button className="open-button" type="button" onClick={() => toast.info('Profile editing is ready to extend.')}>
            Edit profile
          </button>
        </div>

        <div className="stats-grid">
          <div>
            <strong>{favorites.length}</strong>
            <span>Favorites</span>
          </div>
          <div>
            <strong>{Math.max(favorites.length, 8)}</strong>
            <span>Movies watched</span>
          </div>
          <div>
            <strong>{recentMovies.length}</strong>
            <span>Recently viewed</span>
          </div>
        </div>

        <div className="recent-panel">
          <h2>Recently viewed</h2>
          {recentMovies.length === 0 ? (
            <p>No recent movies yet.</p>
          ) : (
            <div className="recent-list">
              {recentMovies.map((movie) => (
                <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
                  {movie.Title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
