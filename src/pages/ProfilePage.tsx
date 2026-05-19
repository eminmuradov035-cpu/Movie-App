import { useMemo } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Layout } from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import { useFavorites } from '../hooks/useFavorites'
import { useFavoriteMovies } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'

export function ProfilePage() {
  const { favorites } = useFavorites()
  const { isAuthenticated, user } = useAuth()
  const { t } = usePreferences()
  const favoriteQueries = useFavoriteMovies(favorites.slice(0, 3))
  const recentMovies = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []))
  const profileInitial = useMemo(() => (user?.name || user?.email || 'F').charAt(0).toUpperCase(), [user])

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  return (
    <Layout showSearch={false}>
      <section className="profile-section">
        <div className="profile-hero">
          <div className="avatar" aria-hidden="true">
            <span>{profileInitial}</span>
          </div>
          <div>
            <p className="eyebrow">{t('profile')}</p>
            <h1>{user.name}</h1>
            <p>
              {t('loggedInAs')} {user.email}
            </p>
          </div>
          <button className="open-button" type="button" onClick={() => toast.info(t('profileToast'))}>
            {t('editProfile')}
          </button>
        </div>

        <div className="stats-grid">
          <div>
            <strong>{favorites.length}</strong>
            <span>{t('favorites')}</span>
          </div>
          <div>
            <strong>{Math.max(favorites.length, 8)}</strong>
            <span>{t('moviesWatched')}</span>
          </div>
          <div>
            <strong>{recentMovies.length}</strong>
            <span>{t('recentlyViewed')}</span>
          </div>
        </div>

        <div className="recent-panel">
          <h2>{t('recentlyViewed')}</h2>
          {recentMovies.length === 0 ? (
            <p>{t('noRecent')}</p>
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
