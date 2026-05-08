import { Film, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import type { LanguageCode } from '../context/preferences'
import { useFavorites } from '../hooks/useFavorites'
import { usePreferences } from '../hooks/usePreferences'
import { Footer } from './Footer'

type LayoutProps = {
  children: ReactNode
  searchValue?: string
  onSearchChange?: (value: string) => void
  showSearch?: boolean
}

export function Layout({ children, searchValue, onSearchChange, showSearch = true }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { favorites, clearFavorites } = useFavorites()
  const { language, setLanguage, setTheme, t, theme } = usePreferences()

  const handleLogout = () => {
    const confirmed = window.confirm(t('logoutConfirm'))

    if (confirmed) {
      clearFavorites()
      toast.info(t('logoutDone'))
      navigate('/')
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav-bar" aria-label="Primary navigation">
          <Link to="/" className="brand" aria-label={`${t('appName')} home`}>
            <Film size={30} aria-hidden="true" />
            <span>{t('appName')}</span>
          </Link>

          <button
            className="icon-button menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>

          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              {t('home')}
            </NavLink>
            <NavLink to="/favorites" className="favorites-link" onClick={() => setMenuOpen(false)}>
              {t('favorites')} <span aria-label={`${favorites.length} ${t('favorites')}`}>{favorites.length}</span>
            </NavLink>
            <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
              {t('profile')}
            </NavLink>
            <div className="preference-controls">
              <button
                className="theme-toggle"
                type="button"
                aria-label={t('theme')}
                title={t('theme')}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
                <span>{theme === 'dark' ? t('dark') : t('light')}</span>
              </button>
              <label className="language-select">
                <span>{t('language')}</span>
                <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)}>
                  <option value="az">AZ</option>
                  <option value="en">EN</option>
                  <option value="ru">RUS</option>
                  <option value="de">DE</option>
                </select>
              </label>
            </div>
            <button className="logout-button" type="button" onClick={handleLogout}>
              <LogOut size={17} aria-hidden="true" />
              {t('logout')}
            </button>
          </div>
        </nav>

        {showSearch && (
          <div className="search-wrap">
            <label className="search-box" htmlFor="movie-search">
              <Search size={20} aria-hidden="true" />
              <input
                id="movie-search"
                type="search"
                value={searchValue ?? ''}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder={t('searchPlaceholder')}
                aria-label="Search movies"
              />
              {Boolean(searchValue) && (
                <button
                  className="clear-search"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange?.('')}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>
        )}
      </header>

      <main>{children}</main>
      <Footer />
    </div>
  )
}
