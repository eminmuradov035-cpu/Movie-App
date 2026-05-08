import { LogIn, User, UserPlus } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Layout } from '../components/Layout'
import { useFavorites } from '../hooks/useFavorites'
import { useFavoriteMovies } from '../hooks/useMovies'
import { usePreferences } from '../hooks/usePreferences'

type AuthMode = 'login' | 'register'
type LocalProfile = {
  name: string
  email: string
}

const PROFILE_STORAGE_KEY = 'just-film-profile'

function getStoredProfile(): LocalProfile | null {
  const stored = localStorage.getItem(PROFILE_STORAGE_KEY)

  if (!stored) {
    return null
  }

  try {
    return JSON.parse(stored) as LocalProfile
  } catch {
    return null
  }
}

export function ProfilePage() {
  const { favorites } = useFavorites()
  const { t } = usePreferences()
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [profile, setProfile] = useState<LocalProfile | null>(getStoredProfile)
  const [formValues, setFormValues] = useState({
    name: profile?.name ?? '',
    email: profile?.email ?? '',
    password: '',
  })
  const favoriteQueries = useFavoriteMovies(favorites.slice(0, 3))
  const recentMovies = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []))
  const activeCopy = authMode === 'login' ? t('loginCopy') : t('registerCopy')
  const authTitle = authMode === 'login' ? t('loginTitle') : t('registerTitle')

  const profileInitial = useMemo(() => (profile?.name || profile?.email || 'F').charAt(0).toUpperCase(), [profile])

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextProfile = {
      name: formValues.name.trim() || formValues.email.split('@')[0] || 'Film Explorer',
      email: formValues.email.trim(),
    }

    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile))
    setProfile(nextProfile)
    toast.success(authMode === 'login' ? t('loginTitle') : t('registerTitle'))
  }

  const updateFormValue = (field: keyof typeof formValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }))
  }

  return (
    <Layout showSearch={false}>
      <section className="profile-section">
        <div className={`auth-panel ${authMode === 'register' ? 'is-register' : ''}`}>
          <div className="auth-visual" aria-hidden="true">
            {authMode === 'login' ? <LogIn size={58} /> : <UserPlus size={58} />}
          </div>
          <form className="auth-form" onSubmit={handleAuthSubmit}>
            <p className="eyebrow">{t('authEyebrow')}</p>
            <h1>{authTitle}</h1>
            <p>{activeCopy}</p>
            {authMode === 'register' && (
              <label>
                <span>{t('name')}</span>
                <input value={formValues.name} onChange={(event) => updateFormValue('name', event.target.value)} />
              </label>
            )}
            <label>
              <span>{t('email')}</span>
              <input
                type="email"
                value={formValues.email}
                onChange={(event) => updateFormValue('email', event.target.value)}
                required
              />
            </label>
            <label>
              <span>{t('password')}</span>
              <input
                type="password"
                value={formValues.password}
                onChange={(event) => updateFormValue('password', event.target.value)}
                minLength={4}
                required
              />
            </label>
            <button className="open-button auth-submit" type="submit">
              {authMode === 'login' ? t('login') : t('register')}
            </button>
            <button
              className="auth-switch"
              type="button"
              onClick={() => setAuthMode((mode) => (mode === 'login' ? 'register' : 'login'))}
            >
              {authMode === 'login' ? `${t('needAccount')} ${t('register')}` : `${t('haveAccount')} ${t('login')}`}
            </button>
          </form>
        </div>

        <div className="profile-hero">
          <div className="avatar" aria-hidden="true">
            {profile ? <span>{profileInitial}</span> : <User size={44} />}
          </div>
          <div>
            <p className="eyebrow">{t('profile')}</p>
            <h1>{profile?.name ?? 'Film Explorer'}</h1>
            <p>{profile ? `${t('loggedInAs')} ${profile.email}` : t('registerCopy')}</p>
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
